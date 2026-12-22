import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { structuredPatch } from "diff";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import type { EngineConfig } from "../normalise/masks.ts";
import type { Hunk, SideCapture } from "../types.ts";
import { hunkId, journeyPairs, pagePairs } from "./pages.ts";
import { detectableNote, mannWhitney, smallestAttainableP } from "./stats.ts";
import { timingAdvice } from "./timing-advice.ts";

export { mannWhitney } from "./stats.ts";

export interface EngineContext {
  config: EngineConfig;
  /** Directory the captures live in (`<dir>/a`, `<dir>/b`); screenshot diffs are written to `<dir>/diff`. */
  captureDir?: string;
}

type Engine = (a: SideCapture, b: SideCapture, ctx: EngineContext) => Hunk[];

// ---- journeys ------------------------------------------------------------------

/** A journey that completes on one side and fails on the other is the loudest possible diff. */
export const journeyOutcomes: Engine = (a, b) => {
  const hunks: Hunk[] = [];
  for (const pair of journeyPairs(a, b)) {
    if (pair.a.run !== 1) continue;
    if (!pair.a.error && pair.b.error) {
      hunks.push({ id: hunkId("dom", pair.a.journey), artefact: "dom", scope: pair.a.journey, severity: "fail", summary: `journey "${pair.a.journey}" completed on a but failed on b`, detail: pair.b.error });
    } else if (pair.a.error && !pair.b.error) {
      hunks.push({ id: hunkId("dom", pair.a.journey), artefact: "dom", scope: pair.a.journey, severity: "info", summary: `journey "${pair.a.journey}" failed on a but completed on b (fixed)`, detail: pair.a.error });
    } else if (pair.a.error && pair.b.error) {
      hunks.push({ id: hunkId("dom", pair.a.journey), artefact: "dom", scope: pair.a.journey, severity: "info", summary: `journey "${pair.a.journey}" failed on both sides`, detail: `a: ${pair.a.error}\nb: ${pair.b.error}` });
    }
  }
  return hunks;
};

// ---- dom -----------------------------------------------------------------------

export const dom: Engine = (a, b) => {
  const hunks: Hunk[] = [];
  for (const pair of pagePairs(a, b)) {
    if (pair.a.aria === pair.b.aria) continue;
    const patch = structuredPatch("a", "b", pair.a.aria, pair.b.aria, undefined, undefined, { context: 2 });
    for (const h of patch.hunks) {
      const added = h.lines.filter((l) => l.startsWith("+")).length;
      const removed = h.lines.filter((l) => l.startsWith("-")).length;
      hunks.push({
        id: hunkId("dom", pair.pageKey),
        artefact: "dom",
        scope: pair.pageKey,
        path: pair.path,
        severity: "fail",
        summary: `${pair.pageKey}: semantic DOM differs (+${added} −${removed} lines at line ${h.oldStart})`,
        detail: h.lines.join("\n")
      });
    }
  }
  return hunks;
};

// ---- screenshot ------------------------------------------------------------------

/**
 * The box around every pixel pixelmatch marked as differing (drawn in its diff colour, pure red; the unchanged
 * pixels are drawn grey and anti-aliasing yellow). Where on the page a diff is tells a reader what changed
 * without the diff image, which lives in a CI artifact a log reader may not be able to open.
 */
export function diffRegion(diff: { width: number; height: number; data: Uint8Array | Buffer }): { x: number; y: number; width: number; height: number } | undefined {
  let minX = Infinity, minY = Infinity, maxX = -1, maxY = -1;
  for (let y = 0; y < diff.height; y++) {
    for (let x = 0; x < diff.width; x++) {
      const i = (y * diff.width + x) * 4;
      if (diff.data[i] === 255 && diff.data[i + 1] === 0 && diff.data[i + 2] === 0) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  return maxX < 0 ? undefined : { x: minX, y: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
}

function regionText(r: ReturnType<typeof diffRegion>): string {
  return r ? ` in ${r.width}×${r.height} at (${r.x}, ${r.y})` : "";
}

export const screenshot: Engine = (a, b, ctx) => {
  const hunks: Hunk[] = [];
  if (!ctx.captureDir) return hunks;
  for (const pair of pagePairs(a, b)) {
    if (!pair.a.screenshot || !pair.b.screenshot) continue;
    const fileA = join(ctx.captureDir, "a", pair.a.screenshot);
    const fileB = join(ctx.captureDir, "b", pair.b.screenshot);
    if (!existsSync(fileA) || !existsSync(fileB)) continue;
    const pngA = PNG.sync.read(readFileSync(fileA));
    const pngB = PNG.sync.read(readFileSync(fileB));
    if (pngA.width !== pngB.width || pngA.height !== pngB.height) {
      hunks.push({ id: hunkId("screenshot", pair.pageKey), artefact: "screenshot", scope: pair.pageKey, path: pair.path, severity: "fail", summary: `${pair.pageKey}: screenshot size differs (${pngA.width}×${pngA.height} vs ${pngB.width}×${pngB.height})` });
      continue;
    }
    const diffPng = new PNG({ width: pngA.width, height: pngA.height });
    const differing = pixelmatch(pngA.data, pngB.data, diffPng.data, pngA.width, pngA.height, { threshold: ctx.config.screenshot.pixelThreshold });
    const ratio = differing / (pngA.width * pngA.height);
    if (ratio > ctx.config.screenshot.maxDiffRatio) {
      const diffFile = join(ctx.captureDir, "diff", pair.a.screenshot);
      mkdirSync(dirname(diffFile), { recursive: true });
      writeFileSync(diffFile, PNG.sync.write(diffPng));
      hunks.push({
        id: hunkId("screenshot", pair.pageKey),
        artefact: "screenshot",
        scope: pair.pageKey,
        path: pair.path,
        severity: "fail",
        summary: `${pair.pageKey}: ${(ratio * 100).toFixed(2)}% of pixels differ${regionText(diffRegion(diffPng))} (threshold ${(ctx.config.screenshot.maxDiffRatio * 100).toFixed(2)}%)`,
        detail: `diff image: diff/${pair.a.screenshot}`
      });
    }
  }
  return hunks;
};

// ---- network -----------------------------------------------------------------------

function routeOf(url: string): string {
  return url.replace("{{origin}}", "").replace(/^https?:\/\//, "");
}

/**
 * A streamed media request: a video or audio body, or any partial (206) response. The browser fetches such a
 * file in as many range requests as its buffering needs, which depends on timing, so how often it is requested
 * is not the release's behaviour; whether it is requested, its status and its type are.
 */
export function isStreamedMedia(n: { status: number; contentType: string }): boolean {
  return n.status === 206 || /^(video|audio)\//i.test(n.contentType);
}

/** What a request answered, as one string: two occurrences of a request that answered the same are a pair. */
function answerOf(n: { status: number; contentType: string; cacheControl: string; schemaHash: string }): string {
  return `${n.status} ${n.contentType} ${n.cacheControl} ${n.schemaHash}`;
}

export const network: Engine = (a, b) => {
  const hunks: Hunk[] = [];
  for (const pair of pagePairs(a, b)) {
    const key = (n: { method: string; url: string }) => `${n.method} ${n.url}`;
    const count = (entries: typeof pair.a.network) => {
      const counts = new Map<string, number>();
      for (const n of entries) counts.set(key(n), isStreamedMedia(n) ? 1 : (counts.get(key(n)) ?? 0) + 1);
      return counts;
    };
    const countA = count(pair.a.network);
    const countB = count(pair.b.network);

    for (const [k, c] of countA) {
      const other = countB.get(k) ?? 0;
      const scope = `${k.split(" ")[0]} ${routeOf(k.slice(k.indexOf(" ") + 1))}`;
      if (other === 0) hunks.push({ id: hunkId("network", scope), artefact: "network", scope, path: pair.path, severity: "fail", summary: `${pair.pageKey}: request no longer made on b: ${scope}` });
      else if (other !== c) hunks.push({ id: hunkId("network", scope), artefact: "network", scope, path: pair.path, severity: "fail", summary: `${pair.pageKey}: ${scope} requested ${c}× on a, ${other}× on b` });
    }
    for (const [k] of countB) {
      if (countA.has(k)) continue;
      const scope = `${k.split(" ")[0]} ${routeOf(k.slice(k.indexOf(" ") + 1))}`;
      hunks.push({ id: hunkId("network", scope), artefact: "network", scope, path: pair.path, severity: "fail", summary: `${pair.pageKey}: new request on b: ${scope}` });
    }

    // Per-entry comparison for requests both sides made. Since 1.67.4 a request made more than once on a page is
    // compared occurrence by occurrence, not every a occurrence against one b occurrence: a signed-in 18.0.0 page asks
    // GET /actor twice, anonymous then signed in, and comparing both a answers with b's last read as a schema change on
    // every page of an A/A. An occurrence that answered the same on both sides is paired first, whatever order they
    // arrived in; what is left is paired in arrival order, and only those pairs can differ.
    const group = (entries: typeof pair.a.network) => {
      const groups = new Map<string, typeof entries>();
      for (const n of entries) groups.set(key(n), [...(groups.get(key(n)) ?? []), n]);
      return groups;
    };
    const unmatched = (entries: typeof pair.a.network, other: typeof pair.a.network) => {
      const left = [...other];
      return entries.filter((n) => {
        const i = left.findIndex((m) => answerOf(m) === answerOf(n));
        if (i < 0) return true;
        left.splice(i, 1);
        return false;
      });
    };
    const groupsB = group(pair.b.network);
    for (const [k, entriesA] of group(pair.a.network)) {
      const entriesB = groupsB.get(k);
      if (!entriesB) continue;
      // Streamed media is requested as often as buffering needs: its first request on each side stands for it.
      const streamed = isStreamedMedia(entriesA[0]!);
      const pairsA = streamed ? entriesA.slice(0, 1) : unmatched(entriesA, entriesB);
      const pairsB = streamed ? entriesB.slice(0, 1) : unmatched(entriesB, entriesA);
      for (let i = 0; i < Math.min(pairsA.length, pairsB.length); i++) {
        const na = pairsA[i]!;
        const nb = pairsB[i]!;
        const scope = `${na.method} ${routeOf(na.url)}`;
        const fields: [string, string | number, string | number][] = [
          ["status", na.status, nb.status],
          ["content-type", na.contentType, nb.contentType],
          ["cache-control", na.cacheControl, nb.cacheControl],
          ["response schema", na.schemaHash, nb.schemaHash]
        ];
        for (const [field, va, vb] of fields) {
          // A body one side never got to read says nothing about the release (src/collectors/browser.ts, SCHEMA_UNREAD).
          if (field === "response schema" && (va === "unread" || vb === "unread")) continue;
          if (va !== vb) hunks.push({ id: hunkId("network", scope), artefact: "network", scope, path: pair.path, severity: "fail", summary: `${pair.pageKey}: ${scope} ${field} changed: ${va || "∅"} → ${vb || "∅"}` });
        }
      }
    }
  }
  return dedupe(hunks);
};

// ---- console ---------------------------------------------------------------------------

export const consoleMessages: Engine = (a, b) => {
  const hunks: Hunk[] = [];
  for (const pair of pagePairs(a, b)) {
    const setA = new Set(pair.a.console.map((c) => `${c.level}: ${c.text}`));
    const setB = new Set(pair.b.console.map((c) => `${c.level}: ${c.text}`));
    for (const m of setB) if (!setA.has(m)) hunks.push({ id: hunkId("console", pair.pageKey), artefact: "console", scope: pair.pageKey, path: pair.path, severity: "fail", summary: `${pair.pageKey}: new console message on b`, detail: m });
    for (const m of setA) if (!setB.has(m)) hunks.push({ id: hunkId("console", pair.pageKey), artefact: "console", scope: pair.pageKey, path: pair.path, severity: "info", summary: `${pair.pageKey}: console message gone on b`, detail: m });
  }
  return hunks;
};

// ---- headers ------------------------------------------------------------------------------

export const headers: Engine = (a, b) => {
  const hunks: Hunk[] = [];
  for (const pair of pagePairs(a, b)) {
    // Only pages that were a document request on both sides have comparable headers.
    if (!Object.keys(pair.a.headers).length && !Object.keys(pair.b.headers).length) continue;
    const names = new Set([...Object.keys(pair.a.headers), ...Object.keys(pair.b.headers)]);
    for (const name of [...names].sort()) {
      const va = pair.a.headers[name];
      const vb = pair.b.headers[name];
      if (va === vb) continue;
      const summary = va === undefined ? `${pair.pageKey}: header added on b: ${name}: ${vb}` : vb === undefined ? `${pair.pageKey}: header dropped on b: ${name} (was ${va})` : `${pair.pageKey}: header ${name} changed: ${va} → ${vb}`;
      hunks.push({ id: hunkId("headers", pair.pageKey), artefact: "headers", scope: `${pair.pageKey}/${name}`, path: pair.path, severity: "fail", summary });
    }
  }
  return hunks;
};

// ---- axe ---------------------------------------------------------------------------------------

/**
 * A target without the names a build or a render invents: Svelte's scoped class (`.svelte-lv66pt`) and the counter in a
 * generated id (`#dialog\:c11\:trigger`, Zag's; `#bits-12`). They change when nothing the student meets does.
 */
export const stableTarget = (target: string) =>
  target.replace(/\.svelte-[a-z0-9]+/g, "").replace(/(\\?:)c?\d+(?=\\?:|["'\]\s>]|$)/g, "$1N").replace(/#bits-\d+/g, "#bits-N");

/**
 * What is left of each side once every violation is paired with one of the same rule on the other side: first on the
 * same target, then, since 1.69.0, on the same target but for its generated names. One for one, so a page with one
 * more violation than before still shows it.
 */
function unpaired<T extends { rule: string; target: string }>(a: T[], b: T[]): { onlyA: T[]; onlyB: T[] } {
  const exact = (f: T) => `${f.rule} @ ${f.target}`;
  const setA = new Set(a.map(exact));
  const setB = new Set(b.map(exact));
  const onlyA = a.filter((f) => !setB.has(exact(f)));
  const onlyB = b.filter((f) => {
    if (setA.has(exact(f))) return false;
    const i = onlyA.findIndex((g) => g.rule === f.rule && stableTarget(g.target) === stableTarget(f.target));
    if (i < 0) return true;
    onlyA.splice(i, 1);
    return false;
  });
  return { onlyA, onlyB };
}

export const axe: Engine = (a, b) => {
  const hunks: Hunk[] = [];
  for (const pair of pagePairs(a, b)) {
    const { onlyA, onlyB } = unpaired(pair.a.axe, pair.b.axe);
    for (const f of onlyB) hunks.push({ id: hunkId("axe", pair.pageKey), artefact: "axe", scope: pair.pageKey, path: pair.path, severity: "fail", summary: `${pair.pageKey}: new axe violation on b: ${f.rule} (${f.impact})`, detail: f.target });
    for (const f of onlyA) hunks.push({ id: hunkId("axe", pair.pageKey), artefact: "axe", scope: pair.pageKey, path: pair.path, severity: "info", summary: `${pair.pageKey}: axe violation fixed on b: ${f.rule} (${f.impact})`, detail: f.target });
  }
  return hunks;
};

// ---- metrics ---------------------------------------------------------------------------------------

export const metrics: Engine = (a, b, ctx) => {
  const hunks: Hunk[] = [];
  const apps = new Set([...Object.keys(a.metrics.after), ...Object.keys(b.metrics.after)]);
  for (const app of apps) {
    const afterA = a.metrics.after[app]?.series ?? {};
    const afterB = b.metrics.after[app]?.series ?? {};
    const beforeA = a.metrics.before[app]?.series ?? {};
    const beforeB = b.metrics.before[app]?.series ?? {};
    for (const name of Object.keys(afterA).sort()) {
      if (!(name in afterB)) hunks.push({ id: hunkId("metrics", name), artefact: "metrics", scope: `${app}/${name}`, severity: "fail", summary: `${app}: series missing on b: ${name}` });
    }
    for (const name of Object.keys(afterB).sort()) {
      if (!(name in afterA)) hunks.push({ id: hunkId("metrics", name), artefact: "metrics", scope: `${app}/${name}`, severity: "fail", summary: `${app}: new series on b: ${name}` });
    }
    for (const name of Object.keys(afterA).sort()) {
      if (!(name in afterB) || !(name in beforeA) || !(name in beforeB)) continue;
      const da = afterA[name]! - beforeA[name]!;
      const db = afterB[name]! - beforeB[name]!;
      const allowed = Math.max(ctx.config.metrics.deltaAbsolute, ctx.config.metrics.deltaTolerance * Math.max(Math.abs(da), Math.abs(db)));
      if (Math.abs(da - db) > allowed) {
        hunks.push({ id: hunkId("metrics", name), artefact: "metrics", scope: `${app}/${name}`, severity: "fail", summary: `${app}: ${name} moved by ${fmt(da)} on a and ${fmt(db)} on b under the same traffic` });
      }
    }
  }
  return hunks;
};

// ---- logs -------------------------------------------------------------------------------------------

export const logs: Engine = (a, b, ctx) => {
  const hunks: Hunk[] = [];
  const apps = new Set([...Object.keys(a.logs), ...Object.keys(b.logs)]);
  for (const app of apps) {
    const la = a.logs[app];
    const lb = b.logs[app];
    if (!la || !lb) continue;
    // Since 1.60.0: an app that wrote no JSON line at all on one side is one difference, not one per field, level and
    // the request-id ratio. On 29 Oct the anonymous time app, which no journey visits since mono-repo #327, made 17.
    const silent = la.jsonLines > 0 && lb.jsonLines === 0 && lb.lines === 0 ? "b" : lb.jsonLines > 0 && la.jsonLines === 0 && la.lines === 0 ? "a" : undefined;
    if (silent) {
      const [quiet, loud] = silent === "b" ? ["b", la] : ["a", lb];
      hunks.push({ id: hunkId("logs", app), artefact: "logs", scope: `${app}/silent`, severity: "fail", summary: `${app}: wrote no log line on ${quiet} (${loud.jsonLines} on ${quiet === "b" ? "a" : "b"}): nothing reached it, or it stopped logging` });
      continue;
    }
    const keysA = new Set(la.keys);
    const keysB = new Set(lb.keys);
    for (const k of la.keys) if (!keysB.has(k)) hunks.push({ id: hunkId("logs", app), artefact: "logs", scope: `${app}/${k}`, severity: "fail", summary: `${app}: log field gone on b: ${k}` });
    for (const k of lb.keys) if (!keysA.has(k)) hunks.push({ id: hunkId("logs", app), artefact: "logs", scope: `${app}/${k}`, severity: "fail", summary: `${app}: new log field on b: ${k}` });
    const levels = new Set([...Object.keys(la.byLevel), ...Object.keys(lb.byLevel)]);
    for (const level of levels) {
      const ca = la.byLevel[level] ?? 0;
      const cb = lb.byLevel[level] ?? 0;
      const allowed = Math.max(2, ctx.config.logs.levelTolerance * Math.max(ca, cb));
      if (Math.abs(ca - cb) > allowed) hunks.push({ id: hunkId("logs", app), artefact: "logs", scope: `${app}/${level}`, severity: "fail", summary: `${app}: ${level}-level lines: ${ca} on a, ${cb} on b` });
    }
    if (la.requestIdRatio - lb.requestIdRatio > ctx.config.logs.requestIdDrop) {
      hunks.push({ id: hunkId("logs", app), artefact: "logs", scope: `${app}/request-id`, severity: "fail", summary: `${app}: request-id propagation fell from ${pct(la.requestIdRatio)} to ${pct(lb.requestIdRatio)}` });
    }
    if (la.jsonLines > 0 && lb.jsonLines === 0 && lb.lines > 0) {
      hunks.push({ id: hunkId("logs", app), artefact: "logs", scope: `${app}/json`, severity: "fail", summary: `${app}: logs are no longer JSON lines on b` });
    }
  }
  return hunks;
};

// ---- timing --------------------------------------------------------------------------------------------

export function median(xs: number[]): number {
  const s = [...xs].sort((p, q) => p - q);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid]! : (s[mid - 1]! + s[mid]!) / 2;
}

/** A side's timing samples: each page's TTFBs (one per visit) and each journey's durations (one per completed run). */
export function timingSamples(capture: SideCapture): { byPage: Map<string, { ttfb: number[]; path: string }>; byJourney: Map<string, number[]> } {
  const byPage = new Map<string, { ttfb: number[]; path: string }>();
  const byJourney = new Map<string, number[]>();
  for (const j of capture.journeys) {
    if (!j.error) byJourney.set(j.journey, [...(byJourney.get(j.journey) ?? []), j.durationMs]);
    for (const p of j.pages) {
      if (p.timing.ttfbMs < 0) continue;
      const entry = byPage.get(p.pageKey) ?? { ttfb: [], path: p.path };
      entry.ttfb.push(p.timing.ttfbMs);
      byPage.set(p.pageKey, entry);
    }
  }
  return { byPage, byJourney };
}

export const timing: Engine = (a, b, ctx) => {
  const hunks: Hunk[] = [];
  // A laptop's stack and a live deployment behind a CDN are not the same clock.
  if (a.external || b.external) return hunks;
  const sa = timingSamples(a);
  const sb = timingSamples(b);
  const { minRuns, alpha, minEffect, minShiftMs } = ctx.config.timing;

  const judge = (scope: string, path: string | undefined, label: string, xs: number[], ys: number[]) => {
    if (!xs.length || !ys.length) return;
    const ma = median(xs);
    const mb = median(ys);
    const effect = ma > 0 ? (mb - ma) / ma : 0;
    if (effect < minEffect || mb - ma < minShiftMs) return;
    if (xs.length < minRuns || ys.length < minRuns) {
      hunks.push({ id: hunkId("timing", scope), artefact: "timing", scope, ...(path ? { path } : {}), severity: "info", summary: `${label} median ${ma}ms → ${mb}ms (+${pct(effect)}); ${Math.max(xs.length, ys.length)} run(s), need ${minRuns} to judge. Raise --runs` });
      return;
    }
    // With few samples even a perfectly separated pair cannot reach alpha (3 v 3 gives p=0.081): say so, do not let the engine look quiet.
    const floor = smallestAttainableP(xs.length, ys.length);
    if (floor >= alpha) {
      hunks.push({ id: hunkId("timing", scope), artefact: "timing", scope, ...(path ? { path } : {}), severity: "info", summary: `${label} median ${ma}ms → ${mb}ms (+${pct(effect)}); ${xs.length}/${ys.length} samples cannot reach alpha ${alpha} (best possible p=${floor.toFixed(3)}). Raise --runs` });
      return;
    }
    const { p } = mannWhitney(xs, ys);
    // Reported, never judged (since 1.20.3): the smallest slowdown these runs could have told from noise, after the p the scores read.
    // A journey has one duration per run; a page one TTFB per visit, which can be more than one a run.
    const detectable = detectableNote(xs, ys, alpha, path ? "samples" : "runs");
    if (p < alpha) hunks.push({ id: hunkId("timing", scope), artefact: "timing", scope, ...(path ? { path } : {}), severity: "fail", summary: `${label} slower on b: median ${ma}ms → ${mb}ms (+${pct(effect)}, p=${p.toFixed(3)}, n=${xs.length}/${ys.length}; ${detectable})`, advice: timingAdvice(a, b, scope, path ? "page" : "journey") });
    else hunks.push({ id: hunkId("timing", scope), artefact: "timing", scope, ...(path ? { path } : {}), severity: "info", summary: `${label} median ${ma}ms → ${mb}ms but not significant (p=${p.toFixed(3)}, +${pct(effect)}, n=${xs.length}/${ys.length}; ${detectable})` });
  };

  for (const [pageKey, ea] of sa.byPage) {
    const eb = sb.byPage.get(pageKey);
    if (eb) judge(pageKey, ea.path, `${pageKey} TTFB`, ea.ttfb, eb.ttfb);
  }
  for (const [journey, xs] of sa.byJourney) {
    const ys = sb.byJourney.get(journey);
    if (ys) judge(journey, undefined, `journey ${journey}`, xs, ys);
  }
  return hunks;
};

// ---- helpers -------------------------------------------------------------------------------------------------

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : n.toFixed(3);
}
function pct(n: number): string {
  return `${(n * 100).toFixed(0)}%`;
}
function dedupe(hunks: Hunk[]): Hunk[] {
  const seen = new Set<string>();
  return hunks.filter((h) => {
    const k = `${h.artefact}|${h.scope}|${h.summary}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

export const ENGINES: Record<string, Engine> = { journeyOutcomes, dom, screenshot, network, console: consoleMessages, headers, axe, metrics, logs, timing };
