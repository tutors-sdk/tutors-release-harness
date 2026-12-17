/**
 * The mono-repo's two folder layouts, in one place (since 1.68.1).
 *
 * Up to 18.0.0 the mono-repo kept its apps in `apps/<app>`, its libraries in `packages/{jsr,svelte,npm}/<name>` and its
 * operations in `deploy/`, `observability/`, `supabase/` and `etc/`. Its restructure (tutors-mono-repo #681,
 * docs/REPO-RESTRUCTURE.md there) moves them to `src/apps/<app>`, `src/{course,ui,services,platform}/<name>`,
 * `operate/*`, `reports/api` and `tools/*`; `release/`, `tests/`, the Dockerfile and compose.yaml stay. The harness
 * compares a release from before the move with a candidate after it, so for a while it reads both layouts, often in one
 * comparison.
 *
 * MOVES mirrors the mono-repo's own path map (tools/scripts/restructure/path-map.mjs, MOVES), which that repository keeps
 * for exactly this; tests/monorepo-layout.test.ts holds the two equal when a checkout of it is at hand. Everything else
 * here is derived from it:
 *
 * - The harness's path rules (attribution, change risk, changelog sections) are written in the 18.0.0 layout, as all its
 *   history is. A path of either layout is read through {@link toOld}, which leaves an 18.0.0 path exactly as it is.
 * - A file the harness opens in a checkout or at a ref has a spelling per layout ({@link bothLayouts}), newest first.
 * - A commit that only moves files to where the map puts them changes nothing they do ({@link layoutMoves}).
 *
 * Comments elsewhere that point at a mono-repo file (where a rule or a fixture came from) name it as it was at 18.0.0;
 * {@link toNew} says where it is after the move.
 */
import { existsSync } from "node:fs";
import { join } from "node:path";

/** Every move, old -> new, as tools/scripts/restructure/path-map.mjs lists it (SOURCE_MOVES, its fixtures, ROOT_MOVES). */
const SOURCE_MOVES: readonly (readonly [string, string])[] = [
  ["apps/reader", "src/apps/reader"],
  ["apps/catalogue", "src/apps/catalogue"],
  ["apps/live", "src/apps/live"],
  ["apps/time", "src/apps/time"],
  ["apps/validator", "src/apps/validator"],
  ["packages/jsr/tutors-cli", "src/apps/cli"],
  ["packages/npm/tutors", "src/apps/cli/npm/tutors"],
  ["packages/jsr/types", "src/course/types"],
  ["packages/jsr/model", "src/course/model"],
  ["packages/jsr/course-rules", "src/course/rules"],
  ["packages/jsr/create", "src/course/creation"],
  ["packages/jsr/gen", "src/course/generator"],
  ["packages/jsr/tutors", "src/course/generator/tutors"],
  ["packages/jsr/tutors-lite", "src/course/generator/tutors-lite"],
  ["packages/svelte/quiz", "src/course/quiz"],
  ["packages/svelte/ui-primitives", "src/ui/primitives"],
  ["packages/svelte/ui-components", "src/ui/components"],
  ["packages/svelte/ui-navigators", "src/ui/navigation"],
  ["packages/svelte/themes", "src/ui/themes"],
  ["packages/svelte/utils/a11y", "src/ui/accessibility"],
  ["packages/svelte/utils/tour", "src/ui/tours"],
  ["packages/svelte/course", "src/services/course"],
  ["packages/svelte/data-api", "src/services/data"],
  ["packages/jsr/time", "src/services/time"],
  ["packages/svelte/community", "src/services/community"],
  ["packages/jsr/realtime", "src/services/community/realtime"],
  ["packages/svelte/realtime-supabase", "src/services/community/realtime-supabase"],
  ["packages/svelte/connect", "src/services/identity/connect"],
  ["packages/svelte/identity-sveltekit", "src/services/identity/sveltekit"],
  ["packages/jsr/identity", "src/platform/identity"],
  ["packages/svelte/app-config", "src/platform/app-config"],
  ["packages/svelte/runes", "src/platform/runes"],
  ["packages/svelte/utils/i18n", "src/platform/i18n"],
  ["packages/svelte/utils/logger", "src/platform/logger"],
  ["packages/svelte/utils/metrics", "src/platform/metrics"],
  ["packages/svelte/utils/privacy", "src/platform/privacy"],
  ["packages/svelte/utils/rbac", "src/platform/rbac"],
  ["packages/svelte/utils/runtime", "src/platform/runtime"],
  ["packages/svelte/ui-components/src/learning-objects/content", "src/ui/components/src/content"],
  ["packages/svelte/ui-components/src/learning-objects/layout", "src/ui/components/src/layout"],
  ["packages/svelte/ui-components/src/learning-objects/structure", "src/ui/components/src/structure"],
  ["packages/svelte/ui-components/src/quiz", "src/ui/components/src/content/quiz"],
  ["apps", "src/apps"]
];

const FIXTURE_ROOT = "tests/architecture/fixtures/workspace";

const FIXTURE_MOVES: readonly (readonly [string, string])[] = [
  ["tests/suite-health/fixtures/ears-audit/root/apps", "tests/suite-health/fixtures/ears-audit/root/src/apps"],
  ["tests/suite-health/fixtures/runners-root/apps", "tests/suite-health/fixtures/runners-root/src/apps"],
  ["tests/suite-health/fixtures/runners-root/packages", "tests/suite-health/fixtures/runners-root/src/packages"]
];

const ROOT_MOVES: readonly (readonly [string, string])[] = [
  ["scripts", "tools/scripts"],
  ["patches", "tools/patches"],
  ["packages/jsr-forward", "tools/jsr-forward"],
  ["stryker.config.json", "tools/config/stryker.config.json"],
  ["stryker.nightly.config.json", "tools/config/stryker.nightly.config.json"],
  ["knip.json", "tools/config/knip.json"],
  [".dependency-cruiser.cjs", "tools/config/.dependency-cruiser.cjs"],
  ["playwright.e2e-stack.config.ts", "tools/config/playwright.e2e-stack.config.ts"],
  ["vitest.aliases.ts", "tools/config/vitest.aliases.ts"],
  ["vitest.components.config.ts", "tools/config/vitest.components.config.ts"],
  ["vitest.config.fuzz.ts", "tools/config/vitest.config.fuzz.ts"],
  ["vitest.config.mutation.ts", "tools/config/vitest.config.mutation.ts"],
  ["vitest.config.mutation-nightly.ts", "tools/config/vitest.config.mutation-nightly.ts"],
  ["deploy", "operate/deploy"],
  ["observability", "operate/observability"],
  ["supabase", "operate/supabase"],
  ["etc", "reports/api"],
  ["guides", "docs/guides"],
  ["ARCHITECTURE.md", "docs/ARCHITECTURE.md"],
  ["DESIGN.md", "docs/DESIGN.md"],
  ["SECURITY.md", ".github/SECURITY.md"],
  ["CODE_OF_CONDUCT.md", ".github/CODE_OF_CONDUCT.md"]
];

/** Every move, old -> new. Longer (more specific) paths win, so order does not matter. */
export const MOVES: readonly (readonly [string, string])[] = [
  ...SOURCE_MOVES,
  ...SOURCE_MOVES.map(([from, to]) => [`${FIXTURE_ROOT}/${from}`, `${FIXTURE_ROOT}/${to}`] as const),
  ...FIXTURE_MOVES,
  ...ROOT_MOVES
];

const FORWARD = [...MOVES].sort((x, y) => y[0].length - x[0].length);
const BACKWARD = [...MOVES].sort((x, y) => y[1].length - x[1].length);
const under = (path: string, prefix: string) => path === prefix || path.startsWith(`${prefix}/`);

/** Where a path of the 18.0.0 layout is after the move; any other path is returned as it is. */
export function toNew(path: string): string {
  for (const [from, to] of FORWARD) if (under(path, from)) return to + path.slice(from.length);
  return path;
}

/**
 * Where a path of the moved layout was at 18.0.0; any other path, every 18.0.0 path among them, is returned as it is.
 * The harness's path rules read every mono-repo path through this.
 */
export function toOld(path: string): string {
  for (const [from, to] of BACKWARD) if (under(path, to)) return from + path.slice(to.length);
  return path;
}

/** A mono-repo path (either layout) as it is in each: the moved layout first, then 18.0.0's; one entry when it never moved. */
export function bothLayouts(path: string): string[] {
  return [...new Set([toNew(toOld(path)), toOld(path)])];
}

/** The two layouts, named as the mono-repo's tools/scripts/lib/layout.mjs names them: 18.0.0's and the moved one. */
export type Layout = "packages" | "src";

/** The layout of a mono-repo checkout on disk, as tools/scripts/lib/layout.mjs decides it. */
export function layoutOfTree(dir: string): Layout {
  return existsSync(join(dir, "packages/jsr")) && !existsSync(join(dir, "src/course")) ? "packages" : "src";
}

/** A mono-repo path (either layout) as it is in `layout`. */
export const inLayout = (path: string, layout: Layout): string => (layout === "src" ? toNew(toOld(path)) : toOld(path));

/** One file of `git diff --numstat -M -z`: its lines, and for a rename where it came from. */
export interface NumstatEntry {
  path: string;
  from?: string;
  added: number;
  deleted: number;
}

/** `git diff --numstat -M -z` output: `added\tdeleted\tpath\0`, or for a rename `added\tdeleted\t\0from\0to\0`. */
export function parseNumstatZ(text: string): NumstatEntry[] {
  const parts = text.split("\0");
  const out: NumstatEntry[] = [];
  const count = (s: string) => (s === "-" ? 0 : Number(s));
  for (let i = 0; i < parts.length; i++) {
    const m = /^(-|\d+)\t(-|\d+)\t(.*)$/s.exec(parts[i]!.replace(/^\n/, ""));
    if (!m) continue;
    if (m[3] !== "") out.push({ path: m[3]!, added: count(m[1]!), deleted: count(m[2]!) });
    else {
      out.push({ from: parts[i + 1]!, path: parts[i + 2]!, added: count(m[1]!), deleted: count(m[2]!) });
      i += 2;
    }
  }
  return out;
}

/**
 * The renames in a diff that are the layout move: a file from an 18.0.0 path to where {@link toNew} puts it. `pure` are
 * those with not a line changed (the bulk of #681: 809 of its 980 moves); the rest changed some lines on the way (an
 * import path rewritten) and are kept as one change at the new path with those lines.
 */
export function layoutMoves(entries: NumstatEntry[]): { pure: NumstatEntry[]; edited: NumstatEntry[] } {
  const moves = entries.filter((e) => e.from !== undefined && e.from !== e.path && toNew(e.from) === e.path);
  return { pure: moves.filter((e) => e.added === 0 && e.deleted === 0), edited: moves.filter((e) => e.added + e.deleted > 0) };
}

/**
 * Whether a list of changed paths (a `--no-renames` diff) can hold a layout move at all: a path of the moved layout beside
 * its 18.0.0 spelling. Only then is the diff asked again with rename detection, so a range wholly in one layout is read
 * exactly as before.
 */
export function mayHoldLayoutMoves(paths: string[]): boolean {
  const all = new Set(paths);
  return paths.some((p) => {
    const old = toOld(p);
    return old !== p && all.has(old);
  });
}

/** Where the database migrations are, in the moved layout first. scripts/fetch-migrations.sh mirrors this list. */
export const MIGRATIONS = bothLayouts("supabase/migrations");

/** The reader overlay whose `newTag` pins production on main, in the moved layout first. */
export const READER_OVERLAYS = bothLayouts("deploy/k8s/overlays/reader/kustomization.yaml");
