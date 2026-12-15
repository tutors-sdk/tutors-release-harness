import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { userInfo } from "node:os";
import { basename, join, resolve } from "node:path";
import { isUrl } from "../claims/rules.ts";
import { OPENVEX_FILE } from "../image-static/vex.ts";
import { SLO_FILE } from "../slo/schema.ts";
import { ROOT } from "../stack.ts";
import type { RunReport } from "../types.ts";
import { DEFAULT_SCOPES, SCOPES, renderDoctor, runDoctor, type Scope } from "./doctor.ts";
import { realDoctorDeps } from "./doctor-real.ts";
import { GUARDS, realGit, realScript, runGuard, type GuardKind } from "./guard.ts";
import { harnessHome, imageCacheDir, locksDir, noiseDir, overridesFile, rollbacksDir } from "./home.ts";
import { LockHeldError, acquireLock, lockHolder } from "./lock.ts";
import { realExec } from "../images.ts";
import { COMPARE_DEFAULTS, ReleaseResolutionError, planCompare, realFetch, renderDryRun, resolveLastRelease, runCompare, type FetchLike } from "./compare.ts";
import { realVulnDbDeps, vulnDbStatus, vulnDbUpdate } from "./vuln-db.ts";
import { describeStatus, noiseHistoryCommand, noiseStatusCommand, recordNight } from "./noise-store.ts";
import { isTag } from "../release-record.ts";
import { BaselineError, RELEASE_DEFAULTS, decideNoise, gateWord, openerFor, planRelease, renderReleasePlan, resolveBaseline, runRelease, type Baseline, type ScoreExtras } from "./release.ts";
import { ScoreInputError, runDirOf, scoreAndWrite, type ScoreSources } from "../score/read.ts";
import { renderBoard } from "../score/render.ts";
import { harnessInfo } from "../version.ts";
import { CHANGES_DEFAULTS, ChangesInputError, renderChangesBoard, runChanges, type ChangesDeps } from "../changes/command.ts";
import { PRUNE_DEFAULTS, prune, renderPrune } from "./prune.ts";
import { ScoreboardInputError } from "../scoreboard/line.ts";
import { GlanceInputError, markItem, statusOf } from "../glance/command.ts";
import { MARK_MEANS } from "../glance/rank.ts";
import { renderGlanceBoard } from "../glance/render.ts";
import { appendRun, defaultScoreboardFile, mutantsFileBeside, readTrends, recordMutants } from "../scoreboard/store.ts";
import { renderSite, renderTrends } from "../scoreboard/render.ts";
import { KAIZEN_DIR, checkFiles, openEscalated, openWhy, renderChecked } from "../why/command.ts";
import { registerOf, registerSummary } from "../why/register.ts";
import { WhyInputError } from "../why/trace.ts";
import { A3InputError, runA3 } from "../a3/command.ts";
import { ReadinessInputError, runReadiness } from "../readiness/command.ts";
import { fetchReleaseHistory, type ReleaseHistory } from "../readiness/releases.ts";
import { tokenFrom, type FetchLike as GithubFetch } from "../changes/github.ts";
import { keepReport } from "../ci/report-archive.ts";
import { readReport, readRulePrs, renderScorecard, scorecard } from "../ci/scorecard.ts";
import { appendOverride, overrideFromReport, readOverrides } from "./override-log.ts";
import {
  PRODUCTION_DEFAULT_TAG,
  PRODUCTION_URLS,
  WORKFLOW_DEFAULTS,
  executePlan,
  latestRecordedIn,
  latestRunIn,
  parseInterval,
  planGate,
  planMutants,
  planNightly,
  planSmoke,
  planWatch,
  portEnv,
  readGateEntry,
  renderPlan,
  watch,
  workflowEnv,
  writeGateSummary,
  type Executor,
  type GateStream,
  type Plan,
  type SmokePart
} from "./tasks.ts";

/** The parsed flags of src/cli.ts, as far as the local commands read them. */
export type Values = Record<string, string | boolean | string[] | undefined>;

const str = (v: Values, name: string): string | undefined => {
  const x = v[name];
  return typeof x === "string" && x !== "" ? x : undefined;
};
const flag = (v: Values, name: string): boolean => v[name] === true;

/** A usage error, printed and turned into exit code 2 by the caller. */
export class UsageError extends Error {}

function integer(v: Values, name: string, fallback: number, min = 0): number {
  const raw = str(v, name);
  if (raw === undefined) return fallback;
  const n = Number(raw);
  if (!Number.isInteger(n) || n < min) throw new UsageError(`--${name} takes a whole number, ${min} or more`);
  return n;
}

// ---- override recording, for `run` and `compare` ------------------------------------------------------

/** After a run: an applied override is written to the local, append-only log (the `harness-override` issue of the workflows). */
export function recordAppliedOverride(report: RunReport, reportDir: string, log: (m: string) => void = console.log, file = overridesFile()): void {
  const entry = overrideFromReport(report, reportDir);
  if (!entry) return;
  const written = appendOverride(file, entry);
  log(`override recorded: #${written.seq} in ${file} (\`harness override list\`)`);
}

// ---- harness doctor -----------------------------------------------------------------------------------

export async function doctorCommand(v: Values): Promise<number> {
  const raw = str(v, "for");
  const scopes = raw ? raw.split(",").map((s) => s.trim()) : DEFAULT_SCOPES;
  for (const s of scopes) if (!(SCOPES as readonly string[]).includes(s)) throw new UsageError(`--for takes ${SCOPES.join(", ")} (comma separated); "${s}" is not one`);
  const env = { ...process.env, ...portEnv(integer(v, "port-offset", 0), process.env) };
  const result = await runDoctor(scopes as Scope[], realDoctorDeps(env));
  console.log(flag(v, "json") ? JSON.stringify(result, null, 2) : renderDoctor(result, process.platform));
  return result.ok ? 0 : 1;
}

// ---- harness vuln-db ----------------------------------------------------------------------------------

export function vulnDbCommand(sub: string | undefined, v: Values): number {
  const deps = realVulnDbDeps(process.env, realExec);
  switch (sub) {
    case "update":
      return vulnDbUpdate(deps);
    case "status":
      return vulnDbStatus(deps, { json: flag(v, "json") });
    default:
      throw new UsageError("vuln-db update|status [--json]");
  }
}

// ---- harness noise ------------------------------------------------------------------------------------

export function noiseCommand(sub: string | undefined, v: Values): number {
  const store = str(v, "store") ?? noiseDir();
  switch (sub) {
    case "record": {
      const status = str(v, "status");
      if (!status) throw new UsageError("noise record needs --status <noise run directory | noise-status.json> [--report r.json] [--tag T] [--store dir]");
      return recordNight({
        status,
        store,
        ...(str(v, "report") ? { report: str(v, "report")! } : {}),
        ...(str(v, "tag") ? { tag: str(v, "tag")! } : {}),
        ...(str(v, "run-url") ? { runUrl: str(v, "run-url")! } : {}),
        ...(str(v, "summary") ? { summary: str(v, "summary")! } : {}),
        ...(str(v, "masks") ? { masks: str(v, "masks")! } : {})
      });
    }
    case "status":
      return noiseStatusCommand({ store, maxAgeDays: integer(v, "noise-max-age-days", 7, 1), json: flag(v, "json"), require: flag(v, "require") });
    case "history":
      return noiseHistoryCommand({ store, json: flag(v, "json"), last: integer(v, "last", 14, 1) });
    default:
      throw new UsageError("noise record|status|history");
  }
}

// ---- harness guard ------------------------------------------------------------------------------------

export function guardCommand(sub: string | undefined, v: Values): number {
  if (sub !== "masks" && sub !== "engine" && sub !== "scoreboard" && sub !== "all") throw new UsageError(`guard ${Object.keys(GUARDS).join("|")}|all --base <ref>`);
  return runGuard(sub as GuardKind | "all", str(v, "base"), { git: realGit, script: realScript, env: process.env, log: (m) => console.log(m) });
}

// ---- harness override ---------------------------------------------------------------------------------

export function overrideCommand(sub: string | undefined, v: Values): number {
  if (sub !== "list") throw new UsageError("override list [--since <ISO date>] [--json]");
  const file = overridesFile();
  const log = readOverrides(file);
  const since = str(v, "since");
  if (since && Number.isNaN(Date.parse(since))) throw new UsageError("--since takes an ISO date, e.g. 2026-07-01");
  const entries = since ? log.entries.filter((e) => Date.parse(e.at) >= Date.parse(since)) : log.entries;
  if (flag(v, "json")) {
    console.log(JSON.stringify({ file, count: entries.length, chainIntact: log.chainIntact, problems: log.problems, entries }, null, 2));
  } else {
    console.log(`overrides applied${since ? ` since ${since}` : ""}: ${entries.length} (${file})`);
    for (const e of entries) console.log(`  #${e.seq} ${e.at} ${e.mode} ${e.a ?? "?"} -> ${e.b ?? "?"} by ${e.by}: ${e.reason}`);
    if (!log.chainIntact) for (const p of log.problems) console.log(`  WARNING: ${p}`);
  }
  return 0;
}

// ---- harness reports ----------------------------------------------------------------------------------

/** Keep a run's report where it outlives the artifact: the store's reports/ directory and its index.json (src/ci/report-archive.ts). */
export function reportsCommand(sub: string | undefined, v: Values, log: (m: string) => void = (m) => console.log(m)): number {
  if (sub !== "keep") throw new UsageError("reports keep --dir <run directory | report.json> [--store dir] [--run-url u] [--keep-last n] [--keep-days n] [--rules rules.json] [--migration dir] [--upgrade dir] [--claims claims.yaml]");
  const dir = str(v, "dir");
  if (!dir) throw new UsageError("reports keep needs --dir <run directory | report.json>");
  const keepLast = v["keep-last"] === undefined ? undefined : integer(v, "keep-last", 0, 1);
  const keepDays = v["keep-days"] === undefined ? undefined : integer(v, "keep-days", 0, 1);
  const opt = (name: string) => str(v, name);
  const { entry, dropped, notKept } = keepReport({
    dir,
    store: opt("store") ?? ".",
    ...(opt("run-url") ? { runUrl: opt("run-url")! } : {}),
    ...(keepLast ? { keepLast } : {}),
    ...(keepDays ? { keepDays } : {}),
    ...(opt("rules") ? { rules: opt("rules")! } : {}),
    ...(opt("migration") ? { migration: opt("migration")! } : {}),
    ...(opt("upgrade") ? { upgrade: opt("upgrade")! } : {}),
    ...(opt("claims") ? { claims: opt("claims")! } : {})
  });
  const rehearsals = entry.files.filter((f) => /\/(migration|upgrade)\/report\.json$/.test(f)).map((f) => f.split("/")[1]);
  log(`kept ${entry.mode} ${entry.ranAt} (${entry.verdict.toUpperCase()}): reports/${entry.id}/ ${entry.files.length} file(s)${entry.score ? `, score ${entry.score.score} (${entry.score.grade})` : ""}${rehearsals.length ? `, with the ${rehearsals.join(" and ")} rehearsal${rehearsals.length > 1 ? "s" : ""}` : ""}${dropped.length ? `; removed ${dropped.length} older` : ""}`);
  for (const why of notKept) log(`  rehearsal not kept: ${why}`);
  if (entry.proposal) log(`  claims proposed: ${entry.proposal.added} added, ${entry.proposal.removed} removed, ${entry.proposal.needsPerson} cause(s) need a person${entry.proposal.changed ? "" : " (the claims file is unchanged)"}`);
  return 0;
}

// ---- harness scorecard --------------------------------------------------------------------------------

/** Score, normalness, Rules and PRs, and what to test by hand, for one run's report (src/ci/scorecard.ts). Informational: exit 0 whatever the score. */
export function scorecardCommand(v: Values, log: (m: string) => void = (m) => console.log(m)): number {
  const where = str(v, "report") ?? str(v, "dir");
  if (!where) throw new UsageError("scorecard needs --report <run directory | report.json> [--rules rules.json] [--json]");
  const card = scorecard(readReport(where), readRulePrs(str(v, "rules")));
  log(flag(v, "json") ? JSON.stringify(card, null, 2) : renderScorecard(card));
  return 0;
}

// ---- harness confidence -------------------------------------------------------------------------------

/** --test-signal, --traceability, --change-risk, --post-deploy: resolved from where the command was run. */
function scoreExtras(v: Values): ScoreExtras {
  const at = (name: string) => (str(v, name) ? resolve(str(v, name)!) : undefined);
  const x = { testSignal: at("test-signal"), traceability: at("traceability"), changeRisk: at("change-risk"), postDeploy: at("post-deploy") };
  return Object.fromEntries(Object.entries(x).filter(([, p]) => p !== undefined)) as ScoreExtras;
}

/**
 * Where `--run` points: a `harness release` directory (gate.json names its runs and the Gate) or one release run
 * (its directory or report.json; the Gate is then worded from the reports given). confidence.json goes beside it.
 */
export function confidenceSources(v: Values): ScoreSources {
  const where = str(v, "run");
  if (!where) throw new UsageError("confidence needs --run <release run dir | report.json | harness release dir> [--migration dir] [--upgrade dir] [--json]");
  const dir = runDirOf(where);
  const gateFile = join(dir, "gate.json");
  const explicit: Partial<ScoreSources> = { ...(str(v, "migration") ? { migration: resolve(str(v, "migration")!) } : {}), ...(str(v, "upgrade") ? { upgrade: resolve(str(v, "upgrade")!) } : {}), ...scoreExtras(v), ...(str(v, "mutants") ? { mutants: resolve(str(v, "mutants")!) } : {}) };
  const harness = (({ version, contractVersion }) => ({ version, contractVersion }))(harnessInfo());
  // The glance's novelty reads the scoreboard: --scoreboard, else the local one (HARNESS_HOME/scoreboard/releases.jsonl).
  explicit.scoreboard = str(v, "scoreboard") ? resolve(str(v, "scoreboard")!) : defaultScoreboardFile(harnessHome());
  if (!existsSync(join(dir, "report.json")) && existsSync(gateFile)) {
    let g: { production?: string; candidate?: string; code: number; steps: (Parameters<typeof gateWord>[1][number])[] };
    try {
      g = JSON.parse(readFileSync(gateFile, "utf8"));
    } catch {
      throw new UsageError(`${gateFile} is not JSON`);
    }
    const runDir = (id: string) => g.steps.find((s) => s.id === id)?.runDir;
    const release = runDir("release");
    if (!release) throw new UsageError(`${gateFile}: the release step has no run directory, so there is nothing to score`);
    const migration = runDir("migration");
    const upgrade = runDir("upgrade");
    return { outDir: dir, gate: gateWord(g.code, g.steps), release, ...(migration ? { migration } : {}), ...(upgrade ? { upgrade } : {}), ...explicit, ...(g.candidate ? { candidate: g.candidate } : {}), ...(g.production ? { baseline: g.production } : {}), harness };
  }
  return { outDir: dir, release: where, ...explicit, harness };
}

/** `harness confidence --run …`: writes confidence.json and prints the board. Exit 0 whatever the score says; 2 for an input it cannot read. */
export function confidenceCommand(v: Values, log: (m: string) => void = (m) => console.log(m)): number {
  let result: ReturnType<typeof scoreAndWrite>;
  try {
    result = scoreAndWrite(confidenceSources(v));
  } catch (e) {
    if (e instanceof ScoreInputError) throw new UsageError(e.message);
    throw e;
  }
  log(flag(v, "json") ? JSON.stringify(result.confidence, null, 2) : renderBoard(result.confidence, result.file));
  return 0;
}

// ---- harness changes ----------------------------------------------------------------------------------

/**
 * `harness changes --a <tag> --b <tag> [--monorepo dir] [--history 6] [--changelog f] [--claims f] [--json] [--out file]`: the change
 * signals between two tags of the monorepo and the change risk they add up to. Exit 0 whatever it found; 2 for what it
 * cannot read (no checkout, a tag the monorepo lacks, an unusable --changelog).
 */
export async function changesCommand(v: Values, deps: ChangesDeps & { log?: (m: string) => void } = {}): Promise<number> {
  const log = deps.log ?? ((m: string) => console.log(m));
  const a = str(v, "a");
  const b = str(v, "b");
  if (!a || !b) throw new UsageError("changes needs --a <older tag> --b <newer tag> [--monorepo dir] [--history 6] [--changelog f] [--claims f] [--json] [--out file]");
  const env = deps.env ?? process.env;
  const monorepo = str(v, "monorepo") ?? env.HARNESS_MONOREPO_DIR?.trim();
  if (!monorepo) throw new UsageError("changes reads git in the monorepo checkout: pass --monorepo <dir> or set HARNESS_MONOREPO_DIR");
  const history = integer(v, "history", CHANGES_DEFAULTS.history, 1);
  const harness = (({ version, contractVersion }) => ({ version, contractVersion }))(harnessInfo());
  let result: Awaited<ReturnType<typeof runChanges>>;
  try {
    result = await runChanges({ a, b, monorepo, history, ...(str(v, "changelog") ? { changelog: str(v, "changelog")! } : {}), ...(str(v, "claims") ? { claims: str(v, "claims")! } : {}), ...(str(v, "out") ? { out: str(v, "out")! } : {}), harness }, { ...deps, env });
  } catch (e) {
    if (e instanceof ChangesInputError) throw new UsageError(e.message);
    throw e;
  }
  log(flag(v, "json") ? JSON.stringify(result.changes, null, 2) : renderChangesBoard(result.changes, result.file));
  return 0;
}

// ---- harness scoreboard ------------------------------------------------------------------------------

export interface ScoreboardDeps {
  home?: string;
  /** The kaizen register (default: this checkout's kaizen/): append records its open countermeasures on the line. */
  kaizen?: string;
  now?: () => Date;
  log?: (m: string) => void;
}

/**
 * `harness scoreboard append|trends|mutants`: the release scoreboard (src/scoreboard/). The file defaults to
 * HARNESS_HOME/scoreboard/releases.jsonl, the local copy; CI passes the `scoreboard` branch's with --file. Advisory:
 * exit 0 when done, 2 for what it cannot read. Nothing here reaches a verdict or an exit code of a run.
 */
export function scoreboardCommand(sub: string | undefined, v: Values, deps: ScoreboardDeps = {}): number {
  const log = deps.log ?? ((m: string) => console.log(m));
  const now = (deps.now ?? (() => new Date()))();
  const home = deps.home ?? harnessHome();
  const file = resolve(str(v, "file") ?? defaultScoreboardFile(home));
  const at = (name: string) => (str(v, name) ? resolve(str(v, name)!) : undefined);
  try {
    switch (sub) {
      case "append": {
        const run = str(v, "run");
        if (!run) throw new UsageError("scoreboard append needs --run <harness release dir | confidence.json> [--file releases.jsonl] [--mutants mutants.jsonl] [--tag T] [--run-url u]");
        const kaizen = deps.kaizen ?? join(ROOT, KAIZEN_DIR);
        const { line } = appendRun({ run, file, kaizen, ...(at("mutants") ? { mutants: at("mutants")! } : {}), ...(str(v, "tag") ? { tag: str(v, "tag")! } : {}), ...(str(v, "run-url") ? { runUrl: str(v, "run-url")! } : {}), now });
        log(flag(v, "json") ? JSON.stringify(line) : `appended ${line.tag} run ${line.run} (Gate ${line.gate}, ${line.rcs === null ? "no RCS" : `RCS ${line.rcs} ${line.band}`}) to ${file}`);
        return 0;
      }
      case "mutants": {
        const run = str(v, "run");
        if (!run) throw new UsageError("scoreboard mutants needs --run <harness mutants --out dir | mutants.json> [--file mutants.jsonl] [--run-url u]");
        const target = at("file") ?? mutantsFileBeside(defaultScoreboardFile(home));
        const { record } = recordMutants({ from: run, file: target, ...(str(v, "run-url") ? { runUrl: str(v, "run-url")! } : {}) });
        log(flag(v, "json") ? JSON.stringify(record) : `recorded the mutants self-test in ${target}`);
        return 0;
      }
      case "trends": {
        const noiseHistory = at("noise-history") ?? join(noiseDir(home), "noise-history.json");
        const t = readTrends({ file, ...(at("mutants") ? { mutants: at("mutants")! } : {}), noiseHistory, now });
        const site = at("site");
        if (site) {
          mkdirSync(site, { recursive: true });
          writeFileSync(join(site, "scoreboard.json"), `${JSON.stringify(t, null, 2)}\n`);
          writeFileSync(join(site, "scoreboard.html"), renderSite(t));
        }
        log(flag(v, "json") ? JSON.stringify(t, null, 2) : `${renderTrends(t, file)}${site ? `\nsite: ${join(site, "scoreboard.html")}, ${join(site, "scoreboard.json")}` : ""}`);
        return 0;
      }
      default:
        throw new UsageError("scoreboard append|trends|mutants");
    }
  } catch (e) {
    if (e instanceof ScoreboardInputError) throw new UsageError(e.message);
    throw e;
  }
}

// ---- harness glance -----------------------------------------------------------------------------------

export interface GlanceDeps {
  now?: () => Date;
  log?: (m: string) => void;
  home?: string;
}

/**
 * `harness glance mark|status --run <harness release dir>`: the Reviewer's marks (SOP step 8). mark appends one line to
 * glance-marks.jsonl and re-renders the glance; exit 0 when recorded, 2 for what it cannot use. status prints the glance
 * with its marks and exits 0 whatever they say (or when there is no glance to read): informational. Neither can change a
 * Gate, a verdict or any other command's exit code.
 */
export function glanceCommand(sub: string | undefined, v: Values, deps: GlanceDeps = {}): number {
  const log = deps.log ?? ((m: string) => console.log(m));
  const now = (deps.now ?? (() => new Date()))();
  const run = str(v, "run");
  switch (sub) {
    case "mark": {
      if (!run) throw new UsageError("glance mark needs --run <harness release dir> --item <n> --mark verified|disputed|escalated --by <name> [--note text]");
      try {
        const o = markItem({ run, item: str(v, "item"), mark: str(v, "mark"), by: str(v, "by"), ...(str(v, "note") ? { note: str(v, "note")! } : {}), now });
        // Escalated: the harness opens the 5 Whys on why it could not show it (C4), beside the release; never a reason to fail the mark.
        let why: { file?: string; error?: string } | undefined;
        if (o.record.whyWanted) {
          try {
            const scoreboard = str(v, "scoreboard") ? resolve(str(v, "scoreboard")!) : defaultScoreboardFile(deps.home ?? harnessHome());
            const w = openEscalated(run, o.record, { now, harness: harnessInfo().version, scoreboard });
            why = { file: w.file };
          } catch (e) {
            why = { error: e instanceof Error ? e.message : String(e) };
          }
        }
        if (flag(v, "json")) log(JSON.stringify({ record: o.record, status: o.status, files: o.files, ...(o.warning ? { warning: o.warning } : {}), ...(why ? { why } : {}) }, null, 2));
        else {
          log(`item ${o.record.item} marked ${o.record.mark} by ${o.record.by} (${MARK_MEANS[o.record.mark].means}): ${o.record.becomes}`);
          if (why?.file) log(`5 Whys opened (escalated glance mark): ${why.file}; Why 1 is the harness's trace, fill Whys 2-5 (harness why check <file>)`);
          if (why?.error) log(`5 Whys: not opened (${why.error}); open it with harness why --run ${run} --finding ${o.record.kind}:${o.record.key}`);
          log(`  ${o.record.finding}`);
          log(o.status.go);
          log(`recorded in ${o.files[0]}; re-rendered ${o.files.slice(1).map((f) => basename(f)).join(", ")}`);
          if (o.warning) log(o.warning);
        }
        return 0;
      } catch (e) {
        if (e instanceof GlanceInputError) throw new UsageError(e.message);
        throw e;
      }
    }
    case "status": {
      if (!run) throw new UsageError("glance status needs --run <harness release dir> [--json]");
      try {
        const s = statusOf(run);
        log(flag(v, "json") ? JSON.stringify({ dir: s.dir, gate: s.confidence.gate, rcs: s.confidence.rcs, band: s.confidence.band, ...s.status, notChecked: s.confidence.glanceBasis?.notChecked ?? [] }, null, 2) : `Gate: ${s.confidence.gate}\n${s.confidence.rcs === null ? (s.confidence.note ?? "No RCS.") : `RCS ${s.confidence.rcs} ${s.confidence.band}: ${s.confidence.meaning}`}\n${renderGlanceBoard({ ...s.confidence, glance: s.status.items }, { dir: s.dir, records: s.records })}`);
      } catch (e) {
        if (!(e instanceof GlanceInputError)) throw e;
        log(flag(v, "json") ? JSON.stringify({ error: e.message }) : `no glance to show: ${e.message}`);
      }
      return 0;
    }
    default:
      throw new UsageError("glance mark|status");
  }
}

// ---- harness why --------------------------------------------------------------------------------------

export interface WhyDeps {
  now?: () => Date;
  log?: (m: string) => void;
  home?: string;
}

/**
 * `harness why --run <dir> --finding <id> [--out kaizen/] [--tag T] [--scoreboard f]`: open a 5 Whys, Why 1 answered from the
 * run's own trace. `harness why check <file|dir...>`: exit 1 when a filled 5 Whys is not ready for the register (a docs
 * lint, never a release gate). `harness why register [--dir kaizen] [--write]`: regenerate the register's table from the
 * files; without --write, exit 1 when README.md does not say what the files say. 2 for what none of them can read.
 */
export function whyCommand(sub: string | undefined, positionals: string[], v: Values, deps: WhyDeps = {}): number {
  const log = deps.log ?? ((m: string) => console.log(m));
  const now = (deps.now ?? (() => new Date()))();
  try {
    switch (sub) {
      case undefined: {
        const run = str(v, "run");
        const finding = str(v, "finding");
        if (!run || !finding) throw new UsageError("why needs --run <run dir | harness release dir> --finding <gate | band | rollback | <rule>:<series> | <glance kind>:<key> | glance:<n> | hunk id> [--out kaizen/] [--tag T] [--scoreboard f]");
        const scoreboard = str(v, "scoreboard") ? resolve(str(v, "scoreboard")!) : defaultScoreboardFile(deps.home ?? harnessHome());
        const w = openWhy({ run, finding, out: str(v, "out") ?? KAIZEN_DIR, ...(str(v, "tag") ? { tag: str(v, "tag")! } : {}), scoreboard, now, harness: harnessInfo().version });
        log(flag(v, "json") ? JSON.stringify(w) : `${w.written ? "5 Whys opened" : "5 Whys already there, left as it is"} (${w.trigger}): ${w.file}
  Why 1 is the harness's trace; fill Whys 2-5, where the chain ends and the countermeasure, then: harness why check ${w.file}`);
        return 0;
      }
      case "check": {
        if (!positionals.length) throw new UsageError("why check <file|dir...>: the 5 Whys to check (a directory is every .md in it but README.md)");
        const results = checkFiles(positionals);
        log(flag(v, "json") ? JSON.stringify(results, null, 2) : renderChecked(results));
        return results.some((r) => r.problems.length) ? 1 : 0;
      }
      case "register": {
        const dir = resolve(str(v, "dir") ?? KAIZEN_DIR);
        const r = registerOf(dir, flag(v, "write"));
        const s = registerSummary(r.entries, now);
        if (flag(v, "json")) log(JSON.stringify({ file: r.file, inSync: r.inSync || r.written, written: r.written, summary: s, entries: r.entries }, null, 2));
        else {
          log(r.block);
          log(`${s.total} 5 Whys: ${s.open} open, ${s.overdue} overdue, ${s.closed} closed${s.unassigned ? `; ${s.unassigned} open without an owner or a due date` : ""}`);
          log(r.written ? `wrote ${r.file}` : r.inSync ? `${r.file} is up to date` : `${r.file} does not say what the files say: run harness why register --dir ${dir} --write`);
        }
        return r.inSync || r.written ? 0 : 1;
      }
      default:
        throw new UsageError("why [--run <dir> --finding <id>] | why check <file...> | why register [--dir kaizen] [--write]");
    }
  } catch (e) {
    if (e instanceof WhyInputError) throw new UsageError(e.message);
    throw e;
  }
}

// ---- harness a3 ---------------------------------------------------------------------------------------

export interface A3Deps {
  now?: () => Date;
  log?: (m: string) => void;
  fetch?: import("../changes/github.ts").FetchLike;
  env?: NodeJS.ProcessEnv;
}

/**
 * `harness a3 --site <dir> [--kaizen kaizen/] [--noise-history f] [--scoreboard f] [--github f | --fetch-github]`: the A3
 * Aggregator (src/a3/), written into the site beside the reports. Advisory: exit 0 when written, 2 for what it cannot read.
 */
export async function a3Command(v: Values, deps: A3Deps = {}): Promise<number> {
  const log = deps.log ?? ((m: string) => console.log(m));
  const site = str(v, "site");
  if (!site) throw new UsageError("a3 needs --site <dir>: the site with each stream's reports/index.json [--kaizen kaizen/] [--noise-history f] [--scoreboard f] [--github f | --fetch-github]");
  if (str(v, "github") && flag(v, "fetch-github")) throw new UsageError("a3: --github reads a snapshot, --fetch-github asks GitHub: give one");
  const at = (name: string) => (str(v, name) ? resolve(str(v, name)!) : undefined);
  try {
    const { a3, files } = await runA3({
      site: resolve(site),
      kaizen: at("kaizen") ?? join(ROOT, KAIZEN_DIR),
      ...(at("noise-history") ? { noiseHistory: at("noise-history")! } : {}),
      ...(at("scoreboard") ? { scoreboard: at("scoreboard")! } : {}),
      ...(at("mutants") ? { mutants: at("mutants")! } : {}),
      ...(at("github") ? { github: at("github")! } : {}),
      fetchGithub: flag(v, "fetch-github"),
      now: (deps.now ?? (() => new Date()))(),
      harness: harnessInfo().version,
      ...(deps.env ? { env: deps.env } : {}),
      ...(deps.fetch ? { fetch: deps.fetch } : {})
    });
    if (flag(v, "json")) log(JSON.stringify(a3, null, 2));
    else {
      const s = a3.score;
      log(`A3 Aggregator: ${s ? `Gate ${s.gate} on ${s.subject.toLowerCase()} ${s.candidate ?? ""}, ${s.rcs === null ? "no RCS" : `RCS ${s.rcs} ${s.band}`}` : "no judged run kept yet"}`);
      for (const p of a3.current.paretos) log(`  pareto ${p.id}: ${p.caption}`);
      for (const [n, q] of a3.rca.entries()) log(`  Q${n + 1} ${q.question} ${q.depth.kind === "5 whys" ? `-> 5 Whys ${q.depth.file}` : "-> evidence stops"}`);
      if (a3.sources.github.startsWith("read") && a3.sources.github.includes("not answered")) log(`  GitHub: ${a3.sources.github}`);
      log(`wrote ${files.join(", ")}`);
    }
    return 0;
  } catch (e) {
    if (e instanceof A3InputError) throw new UsageError(e.message);
    throw e;
  }
}

// ---- harness readiness --------------------------------------------------------------------------------

/**
 * `harness readiness --site <dir> [--github f] [--releases f | --fetch-releases]`: the overnight readiness page
 * (src/readiness/), written into the site beside the reports. Advisory: exit 0 when written, 2 for what it cannot read.
 * --fetch-releases asks GitHub for the monorepo's release sizes first, so it answers with a promise.
 */
export function readinessCommand(v: Values, deps: { now?: () => Date; log?: (m: string) => void; env?: NodeJS.ProcessEnv; fetch?: GithubFetch } = {}): number | Promise<number> {
  const log = deps.log ?? ((m: string) => console.log(m));
  const site = str(v, "site");
  if (!site) throw new UsageError("readiness needs --site <dir>: the site with main-preview/reports/index.json [--github github.json] [--releases releases.json | --fetch-releases]");
  if (str(v, "releases") && flag(v, "fetch-releases")) throw new UsageError("readiness: --releases reads a release history, --fetch-releases asks GitHub: give one");
  const now = (deps.now ?? (() => new Date()))();
  const write = (fetched?: ReleaseHistory): number => {
    try {
      const { readiness, files } = runReadiness({ site: resolve(site), ...(str(v, "github") ? { github: resolve(str(v, "github")!) } : {}), ...(str(v, "mutants") ? { mutants: resolve(str(v, "mutants")!) } : {}), ...(str(v, "releases") ? { releases: resolve(str(v, "releases")!) } : {}), ...(str(v, "noise-history") ? { noiseHistory: resolve(str(v, "noise-history")!) } : {}), ...(fetched ? { fetched } : {}), now, harness: harnessInfo().version });
      if (flag(v, "json")) log(JSON.stringify(readiness, null, 2));
      else {
        log(`Overnight readiness: ${readiness.nights.length} nights, ${readiness.sources.forecasts} forecast(s) kept; workflow history ${readiness.sources.github}`);
        for (const n of readiness.nights) log(`  ${n.night} ${n.state.padEnd(11)} ${n.note}`);
        log(`  release size: ${readiness.control.summary} Release history ${readiness.control.source}.`);
        log(`  soak toward 2.0: ${readiness.soak.headline} A/A history ${readiness.sources.aa}.`);
        for (const c of readiness.soak.checks) log(`    ${c.check.padEnd(16)} ${c.level}, mutant ${c.mutant.state}: ${c.why}`);
        log(`wrote ${files.join(", ")}`);
      }
      return 0;
    } catch (e) {
      if (e instanceof ReadinessInputError) throw new UsageError(e.message);
      throw e;
    }
  };
  if (!flag(v, "fetch-releases")) return write();
  const token = tokenFrom(deps.env ?? process.env);
  return fetchReleaseHistory({ fetch: deps.fetch ?? (fetch as unknown as GithubFetch), ...(token ? { token } : {}), now }).then(write);
}

// ---- harness prune ------------------------------------------------------------------------------------

/**
 * Remove old run directories under `out/` and an old image cache. A dry run unless `--yes`: deleting is the one thing
 * this command does that cannot be undone, so it says what it would do first. Refuses while a run or a watch holds its lock.
 */
export function pruneCommand(v: Values, deps: { home?: string; now?: Date; log?: (m: string) => void } = {}): number {
  const log = deps.log ?? ((m: string) => console.log(m));
  const home = deps.home ?? harnessHome();
  const root = resolve(str(v, "out") ?? outRoot());
  const rules = { olderThanDays: integer(v, "older-than-days", PRUNE_DEFAULTS.olderThanDays), keepLast: integer(v, "keep-last", PRUNE_DEFAULTS.keepLast), imageCacheDays: integer(v, "image-cache-days", PRUNE_DEFAULTS.imageCacheDays) };
  // --dry-run wins over --yes: asking for both is asking to look.
  const apply = flag(v, "yes") && !flag(v, "dry-run");
  const holder = ["run.lock", "watch.lock"].map((name) => lockHolder(join(locksDir(home), name))).find((h) => h !== undefined);
  if (holder && apply) {
    console.error(`not pruning: ${holder.task} is running (pid ${holder.pid}, since ${holder.since}). Run it again when that has finished.`);
    return 2;
  }
  let release = () => {};
  if (apply) {
    try {
      release = acquireLock(join(locksDir(home), "run.lock"), "harness prune");
    } catch (e) {
      if (!(e instanceof LockHeldError)) throw e;
      console.error(`not pruning: ${e.message}`);
      return 2;
    }
  }
  try {
    const recorded = latestRecordedIn(root);
    const result = prune({
      outRoot: root,
      imageCacheDirs: [resolve(str(v, "image-cache") ?? imageCacheDir(home))],
      ...rules,
      now: deps.now ?? new Date(),
      protectedNames: new Set(recorded ? [basename(recorded)] : []),
      apply
    });
    if (flag(v, "json")) log(JSON.stringify({ applied: result.applied, outRoot: result.outRoot, bytes: result.bytes, failed: result.failed, running: holder?.task ?? null, removals: result.removals, kept: result.runs.filter((r) => r.action === "keep").map((r) => ({ name: r.name, reason: r.reason })) }, null, 2));
    else {
      log(renderPrune(result, rules));
      if (holder) log(`  note: ${holder.task} is running (pid ${holder.pid}); a real prune would refuse until it has finished`);
    }
    return result.failed ? 1 : 0;
  } finally {
    release();
  }
}

// ---- harness local ------------------------------------------------------------------------------------

const outRoot = () => resolve(ROOT, "out");

/**
 * `toStderr`: a child's stdout goes to stderr too (`local compare --json` keeps stdout for its one JSON document).
 * `root`: where the children write their run directories (`--out`). `onSignal`: a child ended by a signal (Ctrl-C reaches it too).
 */
function realExecutor(log: (m: string) => void, o: { toStderr?: boolean; root?: string; onSignal?: (signal: NodeJS.Signals) => void } = {}): Executor {
  const root = o.root ?? outRoot();
  return {
    harness: (argv, env) => {
      const r = spawnSync(process.execPath, [join(ROOT, "bin", "harness.mjs"), ...argv], { cwd: ROOT, stdio: o.toStderr ? ["inherit", 2, 2] : "inherit", env: { ...process.env, ...env } });
      if (r.signal) o.onSignal?.(r.signal);
      return r.status ?? 2;
    },
    latestRun: (mode, since) => latestRunIn(root, mode, since),
    latestRecorded: () => latestRecordedIn(root),
    log
  };
}

/** The person to record an override against: git's user.name, else the OS account. A person, not a bot. */
function whoAmI(): string {
  const r = spawnSync("git", ["config", "user.name"], { cwd: ROOT, encoding: "utf8" });
  return (r.status === 0 && r.stdout.trim()) || userInfo().username;
}

/** The flags of `local compare` other than `--a`, checked: the gate's release step, exploratory (3 runs, no claims). */
export function compareOptions(v: Values): { candidate: string; runs: number; load: string | false; claims?: string; strict: boolean } {
  const load = str(v, "load");
  // `--no-load` reaches here as `no-load: true`, or (util.parseArgs' allowNegative reads it as the negation of `--load`) as `load: false`.
  const noLoad = flag(v, "no-load") || v.load === false;
  if (noLoad && load) throw new UsageError("--load and --no-load contradict each other: keep one");
  if (load && !/^\d+x\d+[smh]$/.test(load)) throw new UsageError("--load takes <rate>x<duration>, e.g. 20x30s");
  return {
    candidate: str(v, "b") ?? COMPARE_DEFAULTS.candidate,
    runs: integer(v, "runs", COMPARE_DEFAULTS.runs, 1),
    load: noLoad ? false : (load ?? WORKFLOW_DEFAULTS.load),
    ...(str(v, "claims") ? { claims: resolve(str(v, "claims")!) } : {}),
    strict: flag(v, "strict")
  };
}

export function buildPlan(task: string | undefined, v: Values, env: NodeJS.ProcessEnv = process.env): Plan {
  const reason = str(v, "override-reason");
  const override = reason || str(v, "override-by") ? { reason: reason ?? "", by: str(v, "override-by") ?? whoAmI() } : undefined;
  switch (task) {
    case "nightly":
      return planNightly({ tag: str(v, "tag") ?? PRODUCTION_DEFAULT_TAG(env), imageCache: resolve(str(v, "image-cache") ?? imageCacheDir()), record: v.record !== false, ...(str(v, "runs") ? { runs: integer(v, "runs", WORKFLOW_DEFAULTS.runs, 1) } : {}), ...(str(v, "load") ? { load: str(v, "load")! } : {}), ...(str(v, "store") ? { store: resolve(str(v, "store")!) } : {}) });
    case "gate": {
      const a = str(v, "a");
      const b = str(v, "b");
      if (!a || !b) throw new UsageError("local gate needs --a <production tag> and --b <candidate tag>");
      const only = str(v, "only");
      if (only && !["release", "migration", "upgrade"].includes(only)) throw new UsageError("--only takes release, migration or upgrade");
      return planGate({
        production: a,
        candidate: b,
        ...(str(v, "claims") ? { claims: resolve(str(v, "claims")!) } : {}),
        ...(str(v, "rules") ? { rules: isUrl(str(v, "rules")!) ? str(v, "rules")! : resolve(str(v, "rules")!) } : {}),
        ...(str(v, "vex") ? { vex: resolve(str(v, "vex")!) } : {}),
        ...(str(v, "slo") ? { slo: resolve(str(v, "slo")!) } : {}),
        ...(str(v, "header-contract") ? { headerContract: resolve(str(v, "header-contract")!) } : {}),
        ...(flag(v, "a2") ? { a2: true } : {}),
        ...(str(v, "runs") ? { runs: integer(v, "runs", WORKFLOW_DEFAULTS.runs, 1) } : {}),
        ...(str(v, "migrations-a") ? { migrationsA: str(v, "migrations-a")! } : {}),
        ...(str(v, "migrations-b") ? { migrationsB: str(v, "migrations-b")! } : {}),
        ...(str(v, "a-digests") ? { productionDigests: str(v, "a-digests")! } : {}),
        ...(str(v, "b-digests") ? { candidateDigests: str(v, "b-digests")! } : {}),
        ...(only ? { only: only as GateStream } : {}),
        ...(override ? { override } : {})
      });
    }
    case "compare": {
      const production = str(v, "a");
      if (!production) throw new UsageError("local compare finds --a (the last release) before it plans; to plan for a tag of your own, pass --a <tag>");
      const { strict: _strict, ...options } = compareOptions(v);
      return planCompare({ ...options, production });
    }
    case "mutants":
      return planMutants({ tag: str(v, "base") ?? PRODUCTION_DEFAULT_TAG(env) });
    case "smoke": {
      const only = str(v, "only");
      if (only && only !== "stacks" && only !== "migration") throw new UsageError("local smoke --only takes stacks or migration");
      return planSmoke({ tag: str(v, "tag") ?? PRODUCTION_DEFAULT_TAG(env), ...(only ? { only: only as SmokePart } : {}) });
    }
    case "watch":
      return planWatch({
        production: str(v, "production") ?? PRODUCTION_URLS(env),
        ...(str(v, "recorded") ? { recorded: resolve(str(v, "recorded")!) } : {}),
        ...(str(v, "deployed") ? { deployed: { tag: str(v, "deployed")!, ...(str(v, "deployed-digests") ? { digests: str(v, "deployed-digests")! } : {}), ...(str(v, "release-record") ? { record: resolve(str(v, "release-record")!) } : {}) } } : {})
      });
    default:
      throw new UsageError("local nightly|gate|mutants|watch|smoke|compare [--dry-run]");
  }
}

function intervalOf(v: Values): number {
  try {
    return parseInterval(str(v, "interval") ?? `${WORKFLOW_DEFAULTS.watchIntervalMinutes}m`);
  } catch (e) {
    throw new UsageError(e instanceof Error ? e.message : String(e));
  }
}

export async function localCommand(task: string | undefined, v: Values): Promise<number> {
  if (task === "compare") return compareCommand(v);
  const plan = buildPlan(task, v);
  const intervalMs = plan.task === "watch" ? intervalOf(v) : 0;
  const env = { ...workflowEnv(process.env), ...portEnv(integer(v, "port-offset", 0), process.env) };
  if (flag(v, "dry-run")) {
    console.log(renderPlan(plan, env));
    if (plan.task === "watch") console.log(`\n${flag(v, "once") ? "once" : `every ${str(v, "interval") ?? `${WORKFLOW_DEFAULTS.watchIntervalMinutes}m`} until Ctrl-C`}`);
    return 0;
  }
  const log = (m: string) => console.log(m);
  const ex = realExecutor(log);
  const home = harnessHome();
  mkdirSync(home, { recursive: true });

  if (plan.task === "watch") return watchCommand(plan, env, ex, v, intervalMs);

  let release: () => void;
  try {
    release = acquireLock(join(locksDir(home), "run.lock"), `harness local ${plan.task}`);
  } catch (e) {
    if (e instanceof LockHeldError) {
      console.error(e.message);
      return 2;
    }
    throw e;
  }
  try {
    log(`harness local ${plan.task}: state in ${home}`);
    const { code, results } = executePlan(plan, env, ex);
    if (plan.task === "gate") {
      const at = new Date();
      const entries = results.map(readGateEntry);
      const files = writeGateSummary(outRoot(), at, { production: str(v, "a")!, candidate: str(v, "b")!, entries, code, at: at.toISOString() });
      log(`\ngate summary (the PR comment, for reading here): ${files.md}`);
    }
    log(`\nharness local ${plan.task}: ${results.map((r) => `${r.id}=${r.code}`).join(" ")} -> exit ${code}`);
    return code;
  } finally {
    release();
  }
}

/** The verdict a run wrote to its report.json, if it wrote one. */
function verdictOf(runDir: string): { verdict?: string } {
  try {
    const v = (JSON.parse(readFileSync(join(runDir, "report.json"), "utf8")) as { verdict?: unknown }).verdict;
    return typeof v === "string" ? { verdict: v } : {};
  } catch {
    return {};
  }
}

/** What the `rollback` issue of post-deploy.yml carries, written to a file instead. */
export function writeRollback(dir: string, at: Date, runDir: string | undefined): string {
  mkdirSync(dir, { recursive: true });
  const report = runDir && existsSync(join(runDir, "report.md")) ? readFileSync(join(runDir, "report.md"), "utf8") : "(no report was written)";
  const file = join(dir, `${at.toISOString().replace(/[:.]/g, "-").slice(0, 19)}-rollback.md`);
  writeFileSync(file, `# Rollback candidate: production differs from the tested release (${at.toISOString().slice(0, 16)}Z)\n\n${report}\n\nReport directory: ${runDir ?? "?"}\n`);
  return file;
}

async function watchCommand(plan: Plan, env: Record<string, string>, ex: Executor, v: Values, intervalMs: number): Promise<number> {
  const once = flag(v, "once");
  let release: () => void;
  try {
    release = acquireLock(join(locksDir(harnessHome()), "watch.lock"), "harness local watch");
  } catch (e) {
    if (!(e instanceof LockHeldError)) throw e;
    // A scheduled run that finds the last one still going does nothing, as the workflow's concurrency group does.
    console.log(`skipped: ${e.message}`);
    return once ? 0 : 2;
  }
  let stop = false;
  let wake: (() => void) | undefined;
  process.once("SIGINT", () => {
    stop = true;
    wake?.();
  });
  try {
    ex.log(`harness local watch: ${once ? "once" : `every ${str(v, "interval") ?? "15m"} until Ctrl-C`}; a difference is written to ${rollbacksDir()}`);
    const outcome = await watch(
      { intervalMs, ...(once ? { max: 1 } : {}) },
      {
        runOnce: () => {
          const { code, results } = executePlan(plan, env, ex);
          const runDir = results.find((r) => r.id === "post-deploy")?.runDir;
          return { code, ...(runDir ? { runDir } : {}), ...(runDir ? verdictOf(runDir) : {}) };
        },
        sleep: (ms) =>
          new Promise<void>((done) => {
            const t = setTimeout(done, ms);
            wake = () => {
              clearTimeout(t);
              done();
            };
          }),
        now: () => new Date(),
        log: (m) => console.log(m),
        onFailure: ({ at, runDir }) => console.log(`rollback record: ${writeRollback(rollbacksDir(), at, runDir)}`),
        shouldStop: () => stop
      }
    );
    return once ? outcome.lastCode : 0;
  } finally {
    release();
  }
}

// ---- harness local compare ----------------------------------------------------------------------------

export interface CompareDeps {
  env?: NodeJS.ProcessEnv;
  /** The Quay API; a test gives it a fake, so nothing here reaches the network. */
  fetch?: FetchLike;
  ex?: Executor;
  home?: string;
  now?: () => number;
  say?: (message: string) => void;
  emit?: (text: string) => void;
}

/**
 * `harness local compare`: `main` (or --b) against the newest release, the gate's release step, as an exploration.
 * Exit 0 when a report was produced, 2 when it could not judge (no release found, an image missing or unverifiable,
 * the run lock held), 1 for a harness fault; `--strict` follows the verdict like `local gate`.
 */
export async function compareCommand(v: Values, deps: CompareDeps = {}): Promise<number> {
  const env = deps.env ?? process.env;
  const json = flag(v, "json");
  const say = deps.say ?? ((m: string) => (json ? console.error(m) : console.log(m)));
  const emit = deps.emit ?? ((t: string) => console.log(t));
  // Every flag is checked before anything is fetched.
  const options = compareOptions(v);
  const portOffset = integer(v, "port-offset", 0);
  let a: string;
  let resolved: string;
  let announce: string;
  const given = str(v, "a");
  if (given) {
    a = given;
    resolved = `${a} (given with --a)`;
    announce = `release: ${resolved}`;
  } else {
    try {
      const found = await resolveLastRelease(env, deps.fetch ?? realFetch);
      a = found.tag;
      resolved = `${a} (${found.how})`;
      announce = `resolved: ${resolved}`;
    } catch (e) {
      if (!(e instanceof ReleaseResolutionError)) throw e;
      console.error(e.message);
      return 2;
    }
  }
  const plan = buildPlan("compare", { ...v, a }, env);
  const planEnv = { ...workflowEnv(env), ...portEnv(portOffset, env) };
  if (flag(v, "dry-run")) {
    if (json) emit(JSON.stringify({ a, resolved, b: options.candidate, strict: options.strict, environment: planEnv, steps: plan.steps.map((s) => ({ id: s.id, title: s.title, argv: s.argv })) }, null, 2));
    else say(renderDryRun({ announce, a, b: options.candidate, plan, env: planEnv }));
    return 0;
  }
  const home = deps.home ?? harnessHome();
  mkdirSync(home, { recursive: true });
  say(announce);
  say(`harness local compare: state in ${home}`);
  return runCompare({
    plan,
    env: planEnv,
    ex: deps.ex ?? realExecutor(say, { toStderr: json }),
    lock: () => acquireLock(join(locksDir(home), "run.lock"), "harness local compare"),
    a,
    b: options.candidate,
    resolved,
    strict: options.strict,
    json,
    ...(deps.now ? { now: deps.now } : {}),
    say,
    emit
  });
}

// ---- harness release ----------------------------------------------------------------------------------

export interface ReleaseCommandDeps {
  env?: NodeJS.ProcessEnv;
  ex?: Executor;
  home?: string;
  now?: () => Date;
  say?: (message: string) => void;
  /** Ctrl-C, for a test; the real one is SIGINT, or a child that SIGINT ended. */
  interrupted?: () => boolean;
  open?: (file: string) => void;
  /** The kaizen register; default this checkout's kaizen/. */
  kaizen?: string;
}

/**
 * `harness release --candidate <tag>`: resolve, noise, changes, release, rehearse, score, report (src/local/release.ts).
 * Every flag and the baseline are checked before anything is pulled; a usage error writes nothing.
 */
export function releaseCommand(v: Values, deps: ReleaseCommandDeps = {}): number {
  const env = deps.env ?? process.env;
  const say = deps.say ?? ((m: string) => console.log(m));
  const now = deps.now ?? (() => new Date());
  const candidate = str(v, "candidate");
  if (!candidate) throw new UsageError("release needs --candidate <tag> (the pushed candidate, e.g. 16.3.0-rc.1)");
  if (!isTag(candidate)) throw new UsageError(`--candidate takes a tag (e.g. 16.3.0-rc.1), not "${candidate}"`);
  let baseline: Baseline;
  try {
    baseline = resolveBaseline({ ...(str(v, "baseline") ? { baseline: str(v, "baseline")! } : {}), ...(str(v, "monorepo") ? { monorepo: resolve(str(v, "monorepo")!) } : {}), env });
  } catch (e) {
    if (e instanceof BaselineError) throw new UsageError(e.message);
    throw e;
  }
  const monorepo = str(v, "monorepo") ?? env.HARNESS_MONOREPO_DIR?.trim();
  // The claims the release carries: --claims, else release/claims.yaml in the monorepo checkout, when there is one.
  const monorepoClaims = monorepo ? resolve(monorepo, "release", "claims.yaml") : undefined;
  const claims = str(v, "claims") ? resolve(str(v, "claims")!) : monorepoClaims && existsSync(monorepoClaims) ? monorepoClaims : undefined;
  // Since 1.23.0: the OpenVEX file beside them the same way: --vex, else release/openvex.json in the checkout, when there is one.
  const monorepoVex = monorepo ? resolve(monorepo, "release", OPENVEX_FILE) : undefined;
  const vex = str(v, "vex") ? resolve(str(v, "vex")!) : monorepoVex && existsSync(monorepoVex) ? monorepoVex : undefined;
  // Since 1.34.0: the SLO file beside them the same way: --slo, else release/slo.yaml in the checkout, when there is one.
  const monorepoSlo = monorepo ? resolve(monorepo, "release", SLO_FILE) : undefined;
  const slo = str(v, "slo") ? resolve(str(v, "slo")!) : monorepoSlo && existsSync(monorepoSlo) ? monorepoSlo : undefined;
  // Since 1.55.0: the header contract the same way: --header-contract, else tests/security/header-contract.json in the checkout.
  const monorepoHeaders = monorepo ? resolve(monorepo, "tests", "security", "header-contract.json") : undefined;
  const headerContract = str(v, "header-contract") ? resolve(str(v, "header-contract")!) : monorepoHeaders && existsSync(monorepoHeaders) ? monorepoHeaders : undefined;
  const rulesArg = str(v, "rules");
  const rules = rulesArg ? (isUrl(rulesArg) ? rulesArg : resolve(rulesArg)) : undefined;
  const fast = flag(v, "fast");
  const out = str(v, "out") ? resolve(str(v, "out")!) : undefined;
  const home = deps.home ?? harnessHome(env);
  const noise = decideNoise(describeStatus(noiseDir(home), now(), RELEASE_DEFAULTS.noiseMaxAgeDays), fast);
  const planEnv = { ...workflowEnv(env), ...portEnv(integer(v, "port-offset", 0), env) };
  const extras = scoreExtras(v);
  // The scoreboard line goes to the local store unless --scoreboard names a file: never into the repository checkout unasked.
  const scoreboard = { file: str(v, "scoreboard") ? resolve(str(v, "scoreboard")!) : defaultScoreboardFile(home), noiseHistory: join(noiseDir(home), "noise-history.json") };
  const kaizen = deps.kaizen ?? join(ROOT, KAIZEN_DIR);
  const options = { candidate, baseline, fast, ...(claims ? { claims } : {}), ...(rules ? { rules } : {}), ...(vex ? { vex } : {}), ...(slo ? { slo } : {}), ...(headerContract ? { headerContract } : {}), ...(out ? { out } : {}), ...(Object.keys(extras).length ? { score: extras } : {}), ...(monorepo ? { monorepo: resolve(monorepo) } : {}), scoreboard, kaizen };
  if (flag(v, "dry-run")) {
    say(renderReleasePlan({ candidate, baseline, fast, stages: planRelease(options, noise), env: planEnv, scoreboard: scoreboard.file, kaizen }));
    return 0;
  }
  mkdirSync(home, { recursive: true });
  let release: () => void;
  try {
    release = acquireLock(join(locksDir(home), "run.lock"), "harness release");
  } catch (e) {
    if (!(e instanceof LockHeldError)) throw e;
    console.error(e.message);
    return 2;
  }
  let stop = false;
  const onSigint = () => {
    stop = true;
  };
  process.on("SIGINT", onSigint);
  try {
    say(`harness release: ${candidate} beside ${baseline.tag} (${baseline.how}); state in ${home}`);
    if (claims) say(`claims: ${claims}`);
    if (vex) say(`OpenVEX: ${vex}`);
    if (slo) say(`SLOs: ${slo}`);
    if (headerContract) say(`header contract: ${headerContract}`);
    const outcome = runRelease(
      { ...options, outRoot: out ?? outRoot(), noise },
      {
        ex: deps.ex ?? realExecutor(say, { root: out ?? outRoot(), onSignal: (signal) => (stop ||= signal === "SIGINT") }),
        env: planEnv,
        now,
        say,
        interrupted: deps.interrupted ?? (() => stop),
        ...(flag(v, "open") ? { open: deps.open ?? ((file: string) => realOpen(file, say)) } : {})
      }
    );
    if (env.GITHUB_TOKEN) say(`GITHUB_TOKEN is set, but posting to a pull request is not built yet; the comment is ${outcome.files.md}`);
    return outcome.code;
  } finally {
    process.off("SIGINT", onSigint);
    release();
  }
}

/** --open: the platform's opener, detached; a machine without one says so and goes on. */
function realOpen(file: string, say: (m: string) => void): void {
  const { command, args } = openerFor(process.platform, file);
  const child = spawn(command, args, { detached: true, stdio: "ignore", windowsVerbatimArguments: process.platform === "win32" });
  child.on("error", (e) => say(`--open: could not run ${command} (${e.message}); open ${file} yourself`));
  child.unref();
}
