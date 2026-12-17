/**
 * Main to RC: what would release mode say if main were cut as a release candidate today?
 *
 *   harness preview resolve [--a <production>] [--b <candidate>] [--force]
 *
 * `main-preview.yml` runs release mode with production on side a and the images of the monorepo's main on side b, with
 * main's own `release/claims.yaml`, and keeps the report and its scorecard on the `main-preview` branch. Nothing is
 * tagged, recorded or deployed: the verdict is a forecast for whoever cuts the next release branch, and the unclaimed
 * diffs are the claims that release will need.
 *
 * This file decides WHAT to judge, from the same sources the monorepo's release-dispatch.yml uses:
 *
 *   production  the reader overlay's `newTag` on the monorepo's main (operate/deploy/k8s/overlays/reader/kustomization.yaml,
 *               deploy/k8s/... before the mono-repo's restructure)
 *   candidate   `sha-<short>` of the newest commit on main whose image-build.yml push run succeeded. A run that
 *               succeeded has pushed, signed and attested all four images, so the tag is never caught mid-build (the
 *               `:main` tag is pushed before it is signed, and a run that picks it up in that window cannot verify it)
 *
 * and skips a pair it has already judged with this harness version, so a quiet day costs one API call, not a run.
 * Since 1.36.2 it also warns when the monorepo has tagged a release newer than that production pin: the pin moves only
 * when the `pnpm deploy:pin` pull request merges (release/SOP.md, step 10), and until then every forecast is judged
 * against the release before (17.0.0 was tagged on 15 October 2026 while main still pinned 16.2.2).
 * Since 1.61.0 production is what production's reader says it serves (src/ci/live-production.ts), and the overlay is the
 * fallback: on 3 November 2026 tutors.dev was moved to 17.1.0-rc.1 by hand while the overlay still pinned 17.0.0.
 * Writes production, candidate, sha, claims_url, skip and reason to $GITHUB_OUTPUT. Exit 2 when it cannot decide.
 */
import { appendFileSync } from "node:fs";
import { parseIndex, type ReportIndex } from "./report-archive.ts";
import { harnessInfo } from "../version.ts";
import { liveProduction, type LiveProduction } from "./live-production.ts";
import { READER_OVERLAYS } from "../monorepo-layout.ts";

export const MONOREPO = "tutors-sdk/tutors-mono-repo";
export const PREVIEW_BRANCH = "main-preview";
/**
 * Since 1.68.1: the reader overlay on main, wherever main's layout keeps it (src/monorepo-layout.ts): the restructured
 * path first, then 18.0.0's. `get` answers undefined for a file main does not have.
 */
export async function readerOverlay(get: (path: string) => Promise<string | undefined>): Promise<string> {
  for (const path of READER_OVERLAYS) {
    const text = await get(path);
    if (text !== undefined) return text;
  }
  throw new Error(`${MONOREPO}@main has none of ${READER_OVERLAYS.join(", ")}`);
}
export const IMAGE_WORKFLOW = "image-build.yml";

const TAG = /^[0-9A-Za-z][0-9A-Za-z._-]{0,127}$/;
const VERSION = /^[0-9]+\.[0-9]+\.[0-9]+([-.][0-9A-Za-z.-]+)?$/;

/** The first `newTag:` in a kustomization, as release-dispatch.yml's sed reads it; undefined unless it is a version. */
export function overlayTag(kustomization: string): string | undefined {
  for (const line of kustomization.split("\n")) {
    const m = /^\s*newTag:\s*"?([^"\s]*)"?\s*$/.exec(line);
    if (m) return VERSION.test(m[1]!) ? m[1]! : undefined;
  }
  return undefined;
}

export interface WorkflowRun {
  head_sha: string;
  head_branch: string | null;
  event: string;
  status: string;
  conclusion: string | null;
  html_url: string;
  updated_at: string;
}

export interface BuiltMain {
  sha: string;
  /** What image-build.yml tagged it: docker/metadata-action's `type=sha,prefix=sha-,format=short`, seven characters. */
  tag: string;
  runUrl: string;
  builtAt: string;
}

/** The newest push to main whose images were built, signed and attested; runs are newest first, as the API lists them. */
export function newestBuiltMain(runs: WorkflowRun[]): BuiltMain | undefined {
  const run = runs.find((r) => r.head_branch === "main" && r.event === "push" && r.status === "completed" && r.conclusion === "success" && /^[0-9a-f]{40}$/.test(r.head_sha));
  return run && { sha: run.head_sha, tag: `sha-${run.head_sha.slice(0, 7)}`, runUrl: run.html_url, builtAt: run.updated_at };
}

/** The kept run that already judged this pair with this harness, if any: the same question has the same answer. */
export function judgedBefore(index: ReportIndex, o: { production: string; candidate: string; harnessVersion: string }) {
  const tagOf = (ref: string | undefined) => ref?.slice(ref.lastIndexOf(":") + 1);
  return index.runs.find((r) => r.mode === "release" && r.harnessVersion === o.harnessVersion && tagOf(r.sides.a.reader) === o.production && tagOf(r.sides.b.reader) === o.candidate);
}

/** X.Y.Z of a release tag (v17.0.0, 17.0.0); undefined for a release candidate or anything else. */
export function releaseVersion(tag: string): [number, number, number] | undefined {
  const m = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(tag);
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : undefined;
}

const newer = (a: [number, number, number], b: [number, number, number]) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];

/** The newest release tag (no -rc) newer than production's own release, if the monorepo has one: production's pin is behind. */
export function newerRelease(tags: string[], production: string): string | undefined {
  const base = /^v?(\d+)\.(\d+)\.(\d+)/.exec(production);
  if (!base) return undefined;
  const pinned: [number, number, number] = [Number(base[1]), Number(base[2]), Number(base[3])];
  let best: { tag: string; v: [number, number, number] } | undefined;
  for (const tag of tags) {
    const v = releaseVersion(tag);
    if (v && newer(v, pinned) > 0 && (!best || newer(v, best.v) > 0)) best = { tag: tag.replace(/^v/, ""), v };
  }
  return best?.tag;
}

export interface Decision {
  production: string;
  candidate: string;
  sha: string;
  claimsUrl: string;
  skip: boolean;
  reason: string;
  /** Set when production came from the overlay and the monorepo has tagged a newer release than it pins. */
  stalePin?: string;
  /** Since 1.61.0: set when production's reader serves something other than the overlay's pin. */
  drift?: string;
}

export interface Sources {
  /** The reader overlay on the monorepo's main. */
  overlay(): Promise<string>;
  /** image-build.yml's runs on main, newest first. */
  imageRuns(): Promise<WorkflowRun[]>;
  /** `reports/index.json` on the main-preview branch; undefined before the first run. */
  index(): Promise<string | undefined>;
  /** The monorepo's tag names, newest first. Optional: without it there is no stale-pin warning. */
  tags?(): Promise<string[]>;
  /** Since 1.61.0: what production serves, given the overlay's pin. Optional: without it production is the pin. */
  live?(pinned: string | undefined): Promise<LiveProduction>;
  /**
   * Since 1.67.1: the full commit a git ref names on the monorepo (a short sha, or a tag such as v18.0.0). Optional:
   * without it, or when it fails, a candidate given by hand names no commit, as before.
   */
  commit?(ref: string): Promise<string>;
}

/** The monorepo ref a registry tag names: `sha-<short>` its commit, `X.Y.Z[-rc.N]` the tag `vX.Y.Z[-rc.N]`; else none. */
export function candidateRef(tag: string): string | undefined {
  const short = /^sha-([0-9a-f]{7,40})$/.exec(tag)?.[1];
  if (short) return short;
  return /^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/.test(tag) ? `v${tag}` : undefined;
}

export async function decide(src: Sources, o: { production?: string | undefined; candidate?: string | undefined; force?: boolean; harnessVersion?: string } = {}): Promise<Decision> {
  let production = o.production;
  let live: LiveProduction | undefined;
  if (!production) {
    const pinned = overlayTag(await src.overlay());
    live = src.live ? await src.live(pinned) : undefined;
    production = live && (live.source === "live" || !pinned) && live.tag !== "main" ? live.tag : pinned;
  }
  if (!production) throw new Error(`could not read a version from newTag in the reader overlay (${READER_OVERLAYS.join(" or ")}) on ${MONOREPO}@main`);
  let candidate = o.candidate;
  let sha = "";
  let built = "";
  if (!candidate) {
    const main = newestBuiltMain(await src.imageRuns());
    if (!main) throw new Error(`no successful push run of ${IMAGE_WORKFLOW} on ${MONOREPO}@main: main has no signed images to judge`);
    ({ tag: candidate, sha } = main);
    built = ` (built ${main.builtAt}, ${main.runUrl})`;
  } else if (src.commit) {
    // Since 1.67.1: a candidate given by hand (a dispatch judging a release, e.g. 18.0.0 or sha-0d83a7c) is resolved to its
    // commit, so its claims, its Rules and the rehearsals' migrations are the candidate's, not main's. Without the commit a
    // claim that names a Rule cannot be checked and the run stops before a verdict (exit 2).
    const ref = candidateRef(candidate);
    if (ref) sha = await src.commit(ref).catch(() => "");
    if (!/^[0-9a-f]{40}$/.test(sha)) sha = "";
  }
  for (const [side, tag] of [["production", production], ["candidate", candidate]] as const) if (!TAG.test(tag)) throw new Error(`${side} "${tag}" is not a registry tag`);
  // Main's claims are the next release's claims so far. A candidate given by hand is read at its commit when it resolves to
  // one; otherwise its claims are main's.
  const claimsUrl = `https://raw.githubusercontent.com/${MONOREPO}/${sha || "main"}/release/claims.yaml`;
  // Only when production is the overlay's: a production given by hand is what the person meant. A failed lookup is no warning.
  const released = o.production || live?.source === "live" || !src.tags ? undefined : newerRelease(await src.tags().catch(() => []), production);
  const stalePin = released && `the monorepo has tagged ${released}, but the reader overlay on main still pins ${production}: production is judged as ${production} until the \`pnpm deploy:pin ${released}\` pull request merges (release/SOP.md, step 10)`;
  const extra = { ...(stalePin ? { stalePin } : {}), ...(live?.drift ? { drift: live.drift } : {}) };
  const harnessVersion = o.harnessVersion ?? harnessInfo().version;
  const seen = o.force ? undefined : judgedBefore(parseIndex(await src.index()), { production, candidate, harnessVersion });
  if (seen) return { production, candidate, sha, claimsUrl, skip: true, ...extra, reason: `${candidate} against ${production} was already judged by harness ${harnessVersion}: ${seen.verdict.toUpperCase()} at ${seen.ranAt}${seen.runUrl ? ` (${seen.runUrl})` : ""}. Nothing new on main since.` };
  return { production, candidate, sha, claimsUrl, skip: false, ...extra, reason: `judging main ${candidate}${built} against production ${production}` };
}

/** The real sources: GitHub's REST API with the workflow's token (the monorepo is public; the token only lifts the rate limit). */
export function githubSources(env: NodeJS.ProcessEnv = process.env): Sources {
  const repo = env.GITHUB_REPOSITORY ?? "tutors-sdk/tutors-release-harness";
  const headers: Record<string, string> = { accept: "application/vnd.github+json", "x-github-api-version": "2022-11-28", ...(env.GH_TOKEN ? { authorization: `Bearer ${env.GH_TOKEN}` } : {}) };
  const get = async (path: string, raw = false, missingOk = false) => {
    const res = await fetch(`https://api.github.com/${path}`, { headers: raw ? { ...headers, accept: "application/vnd.github.raw" } : headers });
    if (missingOk && res.status === 404) return undefined;
    if (!res.ok) throw new Error(`GET ${path}: HTTP ${res.status}`);
    return res.text();
  };
  return {
    overlay: () => readerOverlay((path) => get(`repos/${MONOREPO}/contents/${path}?ref=main`, true, true)),
    imageRuns: async () => (JSON.parse((await get(`repos/${MONOREPO}/actions/workflows/${IMAGE_WORKFLOW}/runs?branch=main&event=push&status=success&per_page=20`))!) as { workflow_runs: WorkflowRun[] }).workflow_runs,
    index: () => get(`repos/${repo}/contents/reports/index.json?ref=${PREVIEW_BRANCH}`, true, true),
    tags: async () => (JSON.parse((await get(`repos/${MONOREPO}/tags?per_page=100`))!) as { name: string }[]).map((t) => t.name),
    live: (pinned) => liveProduction({ pinned, production: env.PRODUCTION_URLS }),
    commit: async (ref) => (JSON.parse((await get(`repos/${MONOREPO}/commits/${encodeURIComponent(ref)}`))!) as { sha: string }).sha
  };
}

/** `harness preview resolve`: decide, print why, and hand the decision to the workflow. Exit 2 when it cannot decide. */
export async function previewResolve(v: { a?: unknown; b?: unknown; force?: unknown }, sources: Sources = githubSources(), env: NodeJS.ProcessEnv = process.env): Promise<number> {
  const text = (x: unknown) => (typeof x === "string" && x ? x : undefined);
  let d: Decision;
  try {
    d = await decide(sources, { production: text(v.a), candidate: text(v.b), force: v.force === true });
  } catch (e) {
    console.error(`::error title=Main to RC::${(e as Error).message}`);
    return 2;
  }
  console.log(d.reason);
  if (d.stalePin) console.log(`::warning title=Production pin is behind a release::${d.stalePin}`);
  if (d.drift) console.log(`::warning title=Production is not the pin::${d.drift}`);
  if (env.GITHUB_OUTPUT) appendFileSync(env.GITHUB_OUTPUT, `production=${d.production}\ncandidate=${d.candidate}\nsha=${d.sha}\nclaims_url=${d.claimsUrl}\nskip=${d.skip}\n`);
  if (env.GITHUB_STEP_SUMMARY) appendFileSync(env.GITHUB_STEP_SUMMARY, `### Main to RC\n\n${d.reason}\n${d.stalePin ? `\n**Production pin is behind a release:** ${d.stalePin}.\n` : ""}${d.drift ? `\n**Production is not the pin:** ${d.drift}.\n` : ""}`);
  return 0;
}
