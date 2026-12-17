import { execFileSync, spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, isAbsolute } from "node:path";
import type { FetchLike } from "../course/capture.ts";
import { loadValidateCorpus, VALIDATE_CORPUS_FILE, ValidateCorpusError, type ValidateCourse } from "./corpus.ts";
import { buildForecast, forecastCourse, forecastFails, forecastText, type Finding, type SideRun } from "./forecast.ts";
import { buildCommand, channelShift, channelShiftText, checkDeployCommand, type DeployCheck } from "./deploy.ts";
import { jsrSpecs, resolveJsr } from "./jsr.ts";
import { npmSpecs, resolveNpm } from "./npm.ts";
import { materialise } from "./source.ts";
import { bothLayouts, inLayout, layoutOfTree } from "../monorepo-layout.ts";

/**
 * `harness validate deploy|forecast` (since 1.63.0, docs/validate-forecast.md). The mono-repo's `tutors validate`
 * checks a lecturer's course folder; since mono-repo #591 the standard netlify.toml runs it before the generator, so it
 * decides whether a course deploys. deploy asks the registry the template names (JSR up to mono-repo 17.x, npm from
 * 18.0.0, #641) whether the command in main's template can run at all; forecast runs main's validate and the published
 * one over the validate corpus and explains every difference by rule; channel (since 1.67.0) says where lecturers get
 * the course tools at two mono-repo tags, for a release run. Exit 0 done, 1 deploy: the command cannot run; forecast
 * --strict: main would stop a course deploying that production lets through; 2 usage or input that cannot be read.
 */

type Values = Record<string, string | boolean | string[] | undefined>;

export class ValidateUsageError extends Error {}

/**
 * The template the standard netlify.toml comes from, in a mono-repo checkout. Since 1.68.1 this and CREATE_MAIN are read
 * in the checkout's own layout (src/monorepo-layout.ts): src/course/rules/src/templates.ts after the restructure.
 */
export const TEMPLATE = "packages/jsr/course-rules/src/templates.ts";
/** main's validate, run from source in a mono-repo checkout (src/course/creation/main.ts after the restructure). */
export const CREATE_MAIN = "packages/jsr/create/main.ts";

/**
 * A mono-repo file in a checkout, in the checkout's layout. The file must stay inside the checkout: a layout path that
 * climbs out of it (`..`) is refused rather than read.
 */
const inCheckout = (dir: string, path: string): string => {
  const root = resolve(dir);
  const file = resolve(root, inLayout(path, layoutOfTree(root)));
  const rel = relative(root, file);
  if (rel === "" || rel.startsWith("..") || isAbsolute(rel)) throw new ValidateUsageError(`${path} is not a file inside the checkout ${root}`);
  return file;
};
/** A Deno-era checkout (mono-repo 17.x and before) pins Deno here; #641 deleted it when the tools moved to Node. */
export const DENO_PIN = ".dvmrc";
/** tsx in a checkout's node_modules: how main's validate runs from source under Node (`pnpm install` in the checkout). */
export const CHECKOUT_TSX = "node_modules/tsx/dist/cli.mjs";

/** Runs one validator (a program and its arguments) over one course folder and returns its findings (tutors validate --format json). */
export type ValidatorRun = (program: string, args: string[], cwd: string) => Finding[];

export const realValidator: ValidatorRun = (program, args, cwd) => {
  const r = spawnSync(program, args, { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  // 0 clean, 1 errors, 2 warnings under --strict: all print the report. 3 (or a crash) printed none.
  if (r.error) throw r.error;
  if (r.status === null || r.status > 2) throw new Error((r.stderr || `${program} exited ${r.status}`).trim().split("\n").slice(-3).join(" "));
  return JSON.parse(r.stdout) as Finding[];
};

/** main's validate from the checkout's source: Deno for a Deno-era checkout, otherwise Node with the checkout's tsx. */
export function mainValidator(dir: string, root: string): { program: string; args: string[] } | { problem: string } {
  const tail = [inCheckout(dir, CREATE_MAIN), "validate", root, "--format", "json"];
  if (existsSync(join(dir, DENO_PIN))) return { program: "deno", args: ["run", "-A", "--quiet", "--no-check", "--no-lock", ...tail] };
  if (!existsSync(join(dir, CHECKOUT_TSX))) return { problem: `the checkout has no ${CHECKOUT_TSX}: run pnpm install in it` };
  return { program: process.execPath, args: [join(dir, CHECKOUT_TSX), ...tail] };
}

export interface ValidateDeps {
  fetch?: FetchLike;
  run?: ValidatorRun;
  materialise?: (course: ValidateCourse, work: string) => string;
  log?: (line: string) => void;
  home: string;
}

const str = (v: Values, k: string) => (typeof v[k] === "string" ? (v[k] as string) : undefined);

function candidateDir(v: Values): string {
  const dir = str(v, "candidate");
  if (!dir) throw new ValidateUsageError("--candidate <mono-repo checkout> is required: the folder holding main's src/course (packages/jsr before the restructure)");
  const abs = resolve(dir);
  if (!existsSync(inCheckout(abs, TEMPLATE))) throw new ValidateUsageError(`${abs} is not a mono-repo checkout with tutors validate: no ${bothLayouts(TEMPLATE).join(" nor ")}`);
  return abs;
}

const write = (path: string | undefined, data: unknown) => {
  if (!path) return;
  mkdirSync(dirname(resolve(path)), { recursive: true });
  writeFileSync(resolve(path), JSON.stringify(data, null, 2) + "\n");
};

export function deployText(d: DeployCheck): string {
  const lines = [`The standard netlify.toml builds with: ${d.command}`];
  for (const s of d.specs) lines.push(s.problem ? `  FAIL ${s.spec} (${s.registry}): ${s.problem}.` : `  ok   ${s.spec} (${s.registry}) -> ${s.version}${s.hasValidate ? " (has validate)" : ""}`);
  lines.push(d.ok ? "Every course built from the template can deploy." : `A course built from this template fails its Netlify deploy until ${d.channel === "npm" ? "npm" : d.channel === "jsr" ? "JSR" : "the registry"} has what the command names.`);
  return lines.join("\n") + "\n";
}

async function deploy(v: Values, deps: ValidateDeps, log: (l: string) => void): Promise<number> {
  const dir = candidateDir(v);
  const result = await checkDeployCommand(readFileSync(inCheckout(dir, TEMPLATE), "utf8"), deps.fetch ?? (globalThis.fetch as FetchLike));
  write(str(v, "out"), result);
  log(v.json ? JSON.stringify(result) : deployText(result).trimEnd());
  return result.ok ? 0 : 1;
}

const sha = (dir: string): string | undefined => {
  try {
    return execFileSync("git", ["rev-parse", "HEAD"], { cwd: dir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return undefined;
  }
};

async function forecast(v: Values, deps: ValidateDeps, log: (l: string) => void): Promise<number> {
  const dir = candidateDir(v);
  const fetch = deps.fetch ?? (globalThis.fetch as FetchLike);
  const run = deps.run ?? realValidator;
  const corpus = loadValidateCorpus(resolve(str(v, "corpus") ?? VALIDATE_CORPUS_FILE));
  const work = resolve(str(v, "dir") ?? join(deps.home, "validate"));

  // What lecturers run today: the package the template runs as validate, as its registry resolves it now (or
  // --production). From mono-repo 18.0.0 (#641) that is `tutors` on npm, run by npx; before, tutors-create on JSR.
  const asked = str(v, "production") ?? "auto";
  const template = buildCommand(readFileSync(inCheckout(dir, TEMPLATE), "utf8")) ?? "";
  const npmSpecText = asked === "auto" ? (npmSpecs(template).find((s) => s.name === "tutors")?.spec ?? (jsrSpecs(template).length === 0 ? "tutors" : undefined)) : asked.startsWith("npm:") ? asked.slice(4) : undefined;
  let production: { spec: string; version?: string; problem?: string };
  let prodRunner: { program: string; args: (root: string) => string[] } | undefined;
  if (npmSpecText !== undefined) {
    const [spec] = npmSpecs(`npx ${npmSpecText}`);
    if (!spec) throw new ValidateUsageError(`--production takes auto, npm:tutors@<range> or a jsr: specifier, not "${asked}"`);
    const resolved = await resolveNpm(spec, fetch, true);
    production = { spec: `npm:${spec.spec}`, ...(resolved.version ? { version: resolved.version } : {}), ...(resolved.problem ? { problem: resolved.problem } : {}) };
    const exact = resolved.version && !resolved.problem ? `${spec.name}@${resolved.version}` : undefined;
    if (exact) prodRunner = { program: "npx", args: (root) => ["--yes", exact, "validate", root, "--format", "json"] };
  } else {
    const specText = asked === "auto" ? (jsrSpecs(template).find((s) => s.name === "tutors-create")?.spec ?? "jsr:@tutors/tutors-create") : asked;
    const [spec] = jsrSpecs(specText);
    if (!spec) throw new ValidateUsageError(`--production takes auto, npm:tutors@<range> or a jsr: specifier such as jsr:@tutors/tutors-create@^5.4.0, not "${asked}"`);
    const resolved = await resolveJsr(spec, fetch, true);
    production = { spec: spec.spec, ...(resolved.version ? { version: resolved.version } : {}), ...(resolved.problem ? { problem: resolved.problem } : {}) };
    const prodModule = resolved.version ? `jsr:@${spec.scope}/${spec.name}@${resolved.version}` : undefined;
    if (prodModule) prodRunner = { program: "deno", args: (root) => ["run", "-A", "--quiet", prodModule, "validate", root, "--format", "json"] };
  }

  const courses = [];
  for (const course of corpus) {
    const root = (deps.materialise ?? materialise)(course, work);
    const side = (program: string | undefined, args: string[] | undefined, cwd: string, problem?: string): SideRun => {
      if (!program || !args) return { problem: problem ?? "not available" };
      try {
        return { findings: run(program, args, cwd) };
      } catch (e) {
        return { problem: e instanceof Error ? e.message : String(e) };
      }
    };
    const prodRun = side(prodRunner?.program, prodRunner?.args(root), work, production.problem);
    const mainCmd = mainValidator(dir, root);
    const mainRun = "problem" in mainCmd ? side(undefined, undefined, dir, mainCmd.problem) : side(mainCmd.program, mainCmd.args, dir);
    courses.push(forecastCourse(course.name, course.commit, prodRun, mainRun));
    log(`${course.name}: main ${mainRun.problem ? `cannot run (${mainRun.problem})` : `${mainRun.findings!.length} findings`}`);
  }
  const candidateSha = sha(dir);
  const result = buildForecast(production, { dir, ...(candidateSha ? { sha: candidateSha } : {}) }, courses);
  write(str(v, "out") ?? join(work, "validate-forecast.json"), result);
  log(v.json ? JSON.stringify(result) : forecastText(result).trimEnd());
  if (courses.some((c) => c.candidate.problem)) return 1;
  return v.strict && forecastFails(result) ? 1 : 0;
}

/**
 * Where a tag's standard netlify.toml is written, newest first: course-rules' template (from mono-repo #591), else the
 * creator's (packages/jsr/create, which wrote every lecturer's netlify.toml up to 17.x). Since 1.68.1 each in both
 * layouts, the restructured one first (src/monorepo-layout.ts): a tag has the one its tree is in.
 */
export const CHANNEL_TEMPLATES = [TEMPLATE, "packages/jsr/create/src/templates.ts"].flatMap(bothLayouts);

/** A mono-repo file at a release tag: `v<ref>` first (the release tags), then the ref as given. */
export type ShowAt = (ref: string, path: string) => string | undefined;

const gitShow =
  (mono: string): ShowAt =>
  (ref, path) => {
    for (const r of /^\d/.test(ref) ? [`v${ref}`, ref] : [ref]) {
      try {
        return execFileSync("git", ["show", `${r}:${path}`], { cwd: mono, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
      } catch {
        // the next spelling, then none
      }
    }
    return undefined;
  };

/**
 * `harness validate channel --monorepo <checkout with tags> --a <production> --b <candidate>` (since 1.67.0): where a
 * course built from each tag's template gets the course tools, whether that moved, the mono-repo change that explains a
 * known move, and whether the candidate's command resolves today. Advisory: exit 0 whatever it finds, 2 usage.
 */
async function channel(v: Values, deps: ValidateDeps & { show?: ShowAt }, log: (l: string) => void): Promise<number> {
  const mono = str(v, "monorepo");
  const a = str(v, "a");
  const b = str(v, "b");
  if (!mono || !a || !b) throw new ValidateUsageError("channel needs --monorepo <mono-repo checkout with its tags>, --a <production tag> and --b <candidate tag>");
  const show = deps.show ?? gitShow(resolve(mono));
  const template = (ref: string) => CHANNEL_TEMPLATES.map((path) => show(ref, path)).find((t) => t !== undefined && buildCommand(t) !== undefined);
  const ta = template(a);
  const tb = template(b);
  const shift = channelShift({ ref: a, ...(ta !== undefined ? { template: ta } : {}) }, { ref: b, ...(tb !== undefined ? { template: tb } : {}) });
  const deploy = tb !== undefined && buildCommand(tb) !== undefined ? await checkDeployCommand(tb, deps.fetch ?? (globalThis.fetch as FetchLike)) : undefined;
  write(str(v, "out"), { ...shift, ...(deploy ? { deploy } : {}) });
  log(v.json ? JSON.stringify({ ...shift, ...(deploy ? { deploy } : {}) }) : channelShiftText(shift, deploy).trimEnd());
  return 0;
}

export async function validateCommand(sub: string | undefined, v: Values, deps: ValidateDeps & { show?: ShowAt }): Promise<number> {
  const log = deps.log ?? ((l: string) => console.log(l));
  try {
    switch (sub) {
      case "deploy":
        return await deploy(v, deps, log);
      case "forecast":
        return await forecast(v, deps, log);
      case "channel":
        return await channel(v, deps, log);
      default:
        throw new ValidateUsageError(`validate takes deploy, forecast or channel${sub ? `, not "${sub}"` : ""}: see harness help validate`);
    }
  } catch (e) {
    if (e instanceof ValidateUsageError || e instanceof ValidateCorpusError) {
      console.error(`harness validate: ${e.message}`);
      return 2;
    }
    throw e;
  }
}
