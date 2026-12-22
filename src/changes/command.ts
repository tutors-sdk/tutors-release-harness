/**
 * `harness changes --a <tag> --b <tag> --monorepo <dir>`: the change signals between two tags of the monorepo, from
 * the same two tags the diff engine compared, not from whatever branch is checked out. Writes changes.json (--out) and
 * prints the board (or the JSON with --json).
 *
 * Advisory, like the score it feeds: exit 0 when computed, whatever it found; 2 when it cannot read what it was
 * given (no checkout, a tag the monorepo does not have, an unreadable --changelog). Orphans are reported, never fatal.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { issuePrs, parseToolingChangelog, type ToolingChangelog } from "./changelog.ts";
import { ChangesInputError, collect, type Git } from "./facts.ts";
import { githubBodies, githubReviews, readBodies, readHeads, readTitles, readReviews, tokenFrom, type BodySource, type FetchLike, type ReviewSource } from "./github.ts";
import { renderChangesBoard } from "./render.ts";
import { claimTexts, buildTraceability, type ClaimText } from "../score/traceability.ts";
import { computeChanges, type Changes } from "./signals.ts";

export const CHANGES_DEFAULTS = { history: 6 } as const;

/** `git -C <dir> <args>`, its stdout; throws with git's own words when it fails. */
export function realGit(dir: string): Git {
  return (args) => {
    const r = spawnSync("git", ["-C", dir, ...args], { encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
    if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${(r.stderr || r.error?.message || "failed").trim()}`);
    return r.stdout;
  };
}

export interface ChangesOptions {
  a: string;
  b: string;
  monorepo: string;
  history: number;
  /** `pnpm release:changelog --json` output, when given. */
  changelog?: string;
  out?: string;
  /** The release's claims.yaml, when given (since 1.56.0): the traceability block names the PRs a claim traces to. */
  claims?: string;
  harness?: { version: string; contractVersion: string };
}

export interface ChangesDeps {
  git?: Git;
  env?: NodeJS.ProcessEnv;
  /** The review source; absent, GitHub's REST API when a token and a GitHub remote are there. */
  reviews?: ReviewSource;
  /** Since 1.41.0: the PR bodies' source; absent, GitHub's REST API when a token and a GitHub remote are there. */
  bodies?: BodySource;
  fetch?: FetchLike;
}

function tooling(file: string): ToolingChangelog {
  if (!existsSync(file)) throw new ChangesInputError(`--changelog: ${file} does not exist`);
  let raw: unknown;
  try {
    raw = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    throw new ChangesInputError(`--changelog: ${file} is not JSON`);
  }
  const t = parseToolingChangelog(raw);
  if (typeof t === "string") throw new ChangesInputError(`--changelog: ${file}: ${t}`);
  return t;
}

/** Collect, ask GitHub for the reviews (or say why not), compute; write changes.json when --out is given. */
function readClaims(file: string): ClaimText[] {
  if (!existsSync(file)) throw new ChangesInputError(`--claims: ${file} does not exist`);
  try {
    return claimTexts(readFileSync(file, "utf8"));
  } catch (e) {
    throw new ChangesInputError(`--claims: ${file} is not YAML: ${e instanceof Error ? e.message : String(e)}`);
  }
}

export async function runChanges(o: ChangesOptions, deps: ChangesDeps = {}): Promise<{ changes: Changes; file?: string }> {
  const dir = resolve(o.monorepo);
  if (!deps.git && !existsSync(join(dir, ".git"))) throw new ChangesInputError(`--monorepo: ${dir} is not a git checkout of the monorepo`);
  const git = deps.git ?? realGit(dir);
  const facts = collect(git, { a: o.a, b: o.b, history: o.history });
  const prs = facts.units.map((u) => u.pr).filter((n): n is number => n !== null);
  const env = deps.env ?? process.env;
  const token = tokenFrom(env);
  const source: ReviewSource | { reason: string } =
    deps.reviews ??
    (!token
      ? { reason: "no GITHUB_TOKEN or GH_TOKEN, so no PR's reviews could be read" }
      : !facts.repo
        ? { reason: "the monorepo checkout's origin is not a GitHub repository" }
        : githubReviews({ token, repo: facts.repo, fetch: deps.fetch ?? (globalThis.fetch as unknown as FetchLike) }));
  const reviews = await readReviews(source, prs);
  const bodySource = deps.bodies ?? (token && facts.repo && !deps.reviews ? githubBodies({ token, repo: facts.repo, fetch: deps.fetch ?? (globalThis.fetch as unknown as FetchLike) }) : undefined);
  const bodies = await readBodies(bodySource, prs);
  const titles = await readTitles(bodySource, prs);
  const heads = await readHeads(bodySource, prs);
  const computed = computeChanges(facts, { reviews, bodies, titles, heads, ...(o.changelog ? { tooling: tooling(resolve(o.changelog)) } : {}), ...(o.harness ? { harness: o.harness } : {}) });
  const changes: Changes = { ...computed, traceability: buildTraceability(computed, o.claims ? readClaims(resolve(o.claims)) : [], o.claims ? "changes.json and claims.yaml" : "changes.json (no claims)", issuePrs(facts.changelog ?? "")) };
  if (!o.out) return { changes };
  const file = resolve(o.out);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, `${JSON.stringify(changes, null, 2)}\n`);
  return { changes, file };
}

export { renderChangesBoard, ChangesInputError };
