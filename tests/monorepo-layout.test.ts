/**
 * The mono-repo's two layouts (since 1.68.1, src/monorepo-layout.ts): its restructure (tutors-mono-repo #681) moves
 * apps/ to src/apps/, packages/ to src/{course,ui,services,platform}/, supabase/ to operate/supabase/ and more. A release
 * from before the move is compared with a candidate after it, so everything the harness reads from the mono-repo by
 * path reads both, in one comparison too. 18.0.0 paths are read exactly as before.
 *
 * With HARNESS_MONOREPO_DIR naming a checkout of the restructure branch, the map is also held to the mono-repo's own
 * (tools/scripts/restructure/path-map.mjs) and to its real trees at v18.0.0 and HEAD.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { describe, expect, it } from "vitest";
import { byPath, byRoute } from "../src/changes/attribute.ts";
import { sectionOf } from "../src/changes/changelog.ts";
import { runChanges } from "../src/changes/command.ts";
import { diffFiles, type Git } from "../src/changes/facts.ts";
import { lockDelta, parseLock } from "../src/changes/lock.ts";
import { appChurn, isProduction, packageOf, type PrRisk } from "../src/changes/signals.ts";
import { readerOverlay } from "../src/ci/main-preview.ts";
import { MIGRATIONS, MOVES, READER_OVERLAYS, bothLayouts, inLayout, layoutMoves, layoutOfTree, mayHoldLayoutMoves, parseNumstatZ, toNew, toOld } from "../src/monorepo-layout.ts";
import { foldCauses } from "../src/report/causes.ts";
import type { Hunk } from "../src/types.ts";
import { CHANNEL_TEMPLATES, CREATE_MAIN, mainValidator, TEMPLATE, validateCommand } from "../src/validate/command.ts";
import { resolveNpm } from "../src/validate/npm.ts";
import { git, BOB } from "./support/changes-repo.ts";

const ROOT = resolve(import.meta.dirname, "..");
const pr = (n: number, files: string[], o: Partial<PrRisk> = {}): PrRisk => ({ pr: n, sha: `${n}`.padStart(40, "0"), title: `PR ${n}`, direct: false, release: false, author: "x", firstContribution: false, files, churn: 1, hotspotsTouched: [], testDelta: { production: 1, tests: 0, ratio: 0, packages: [] }, reviewed: true, points: 0, deductions: [], ...o });
const h = (artefact: Hunk["artefact"], scope: string, summary: string): Hunk => ({ id: `${artefact}:${scope}`, artefact, scope, summary, severity: "fail" });
const cause = (hunk: Hunk) => foldCauses([hunk]).causes[0]!;

describe("the path map", () => {
  it("moves each 18.0.0 path to its new home and back; a path the move never touches is itself in both", () => {
    const pairs: [string, string][] = [
      ["apps/reader/src/routes/+page.svelte", "src/apps/reader/src/routes/+page.svelte"],
      ["packages/jsr/gen/src/tutors.ts", "src/course/generator/src/tutors.ts"],
      ["packages/jsr/tutors/main.ts", "src/course/generator/tutors/main.ts"],
      ["packages/npm/tutors/package.json", "src/apps/cli/npm/tutors/package.json"],
      ["packages/jsr/tutors-cli/main.ts", "src/apps/cli/main.ts"],
      ["packages/svelte/ui-components/src/learning-objects/content/Card.svelte", "src/ui/components/src/content/Card.svelte"],
      ["packages/svelte/utils/rbac/src/lock-store.ts", "src/platform/rbac/src/lock-store.ts"],
      ["supabase/migrations/001_init.sql", "operate/supabase/migrations/001_init.sql"],
      ["deploy/k8s/overlays/reader/kustomization.yaml", "operate/deploy/k8s/overlays/reader/kustomization.yaml"],
      ["scripts/release-rules.ts", "tools/scripts/release-rules.ts"],
      ["etc/tutors-reader.api.md", "reports/api/tutors-reader.api.md"],
      // An app added on a branch from before the move lands beside the others.
      ["apps/newapp/src/x.ts", "src/apps/newapp/src/x.ts"]
    ];
    for (const [old, now] of pairs) {
      expect(toNew(old), old).toBe(now);
      expect(toOld(now), now).toBe(old);
      expect(toOld(old), `${old} is already 18.0.0's`).toBe(old);
      expect(bothLayouts(old)).toEqual([now, old]);
      expect(bothLayouts(now)).toEqual([now, old]);
    }
    for (const stays of ["Dockerfile", "compose.yaml", "pnpm-lock.yaml", "package.json", "release/claims.yaml", "release/deployed.json", "tests/security/header-contract.json", "docs/slo.md", "CHANGELOG.md", ".github/workflows/image-build.yml"]) {
      expect(toNew(stays)).toBe(stays);
      expect(toOld(stays)).toBe(stays);
      expect(bothLayouts(stays)).toEqual([stays]);
    }
    expect(MIGRATIONS).toEqual(["operate/supabase/migrations", "supabase/migrations"]);
    expect(READER_OVERLAYS).toEqual(["operate/deploy/k8s/overlays/reader/kustomization.yaml", "deploy/k8s/overlays/reader/kustomization.yaml"]);
    expect(inLayout(TEMPLATE, "src")).toBe("src/course/rules/src/templates.ts");
    expect(inLayout("src/course/rules/src/templates.ts", "packages")).toBe(TEMPLATE);
  });

  it("scripts/fetch-migrations.sh fetches the same folders, in the same order", () => {
    const script = readFileSync(join(ROOT, "scripts/fetch-migrations.sh"), "utf8");
    const listed = /^migrations=\(([^)]*)\)$/m.exec(script)?.[1]?.trim().split(/\s+/);
    expect(listed).toEqual(MIGRATIONS);
  });

  it("a checkout's layout, as the mono-repo's tools/scripts/lib/layout.mjs decides it", () => {
    const old = mkdtempSync(join(tmpdir(), "harness-layout-old-"));
    mkdirSync(join(old, "packages/jsr/types"), { recursive: true });
    const now = mkdtempSync(join(tmpdir(), "harness-layout-new-"));
    mkdirSync(join(now, "src/course/types"), { recursive: true });
    expect(layoutOfTree(old)).toBe("packages");
    expect(layoutOfTree(now)).toBe("src");
  });
});

describe("a diff across the move", () => {
  // `git diff --numstat -M -z`: two renames (one unchanged, one with an import rewritten), a rename the map does not make,
  // and a file edited in place.
  const Z = ["0\t0\t", "apps/reader/src/a.ts", "src/apps/reader/src/a.ts", "2\t1\t", "packages/svelte/course/src/b.ts", "src/services/course/src/b.ts", "0\t0\t", "docs/x.md", "docs/y.md", "3\t3\tpnpm-lock.yaml", ""].join("\0");

  it("parses the renames and tells the layout's apart: unchanged ones are pure, edited ones keep their lines", () => {
    const entries = parseNumstatZ(Z);
    expect(entries).toEqual([
      { from: "apps/reader/src/a.ts", path: "src/apps/reader/src/a.ts", added: 0, deleted: 0 },
      { from: "packages/svelte/course/src/b.ts", path: "src/services/course/src/b.ts", added: 2, deleted: 1 },
      { from: "docs/x.md", path: "docs/y.md", added: 0, deleted: 0 },
      { path: "pnpm-lock.yaml", added: 3, deleted: 3 }
    ]);
    const { pure, edited } = layoutMoves(entries);
    expect(pure.map((e) => e.path)).toEqual(["src/apps/reader/src/a.ts"]);
    expect(edited.map((e) => e.path)).toEqual(["src/services/course/src/b.ts"]);
  });

  it("diffFiles leaves a pure move out, keeps an edited move as one change at the new path, and leaves any other rename as before", () => {
    const calls: string[][] = [];
    // apps/live/tsconfig.json was rewritten too much for git to see a rename: still one file, at its new path.
    const NO_RENAMES = ["0\t3\tapps/live/tsconfig.json", "0\t9\tapps/reader/src/a.ts", "0\t40\tpackages/svelte/course/src/b.ts", "0\t5\tdocs/x.md", "5\t0\tdocs/y.md", "3\t3\tpnpm-lock.yaml", "4\t0\tsrc/apps/live/tsconfig.json", "9\t0\tsrc/apps/reader/src/a.ts", "41\t0\tsrc/services/course/src/b.ts"].join("\n");
    const fake: Git = (args) => {
      calls.push(args);
      return args.includes("-z") ? Z : NO_RENAMES;
    };
    const { files, moved } = diffFiles(fake, "p", "c");
    expect(files).toEqual([
      { path: "docs/x.md", added: 0, deleted: 5 },
      { path: "docs/y.md", added: 5, deleted: 0 },
      { path: "pnpm-lock.yaml", added: 3, deleted: 3 },
      { path: "src/apps/live/tsconfig.json", added: 4, deleted: 3 },
      { path: "src/services/course/src/b.ts", added: 2, deleted: 1 }
    ]);
    expect(moved).toEqual(["apps/reader/src/a.ts", "src/apps/reader/src/a.ts"]);
    expect(calls).toHaveLength(2);
  });

  it("a diff wholly in one layout is read with the one git call it always was, and its files are untouched", () => {
    for (const paths of [
      ["0\t9\tapps/reader/src/a.ts", "9\t0\tapps/reader/src/c.ts", "1\t1\tpackages/jsr/gen/src/x.ts"],
      ["1\t0\tsrc/apps/reader/src/a.ts", "1\t1\tsrc/course/generator/src/x.ts"]
    ]) {
      const calls: string[][] = [];
      const fake: Git = (args) => (calls.push(args), paths.join("\n"));
      const { files, moved } = diffFiles(fake, "p", "c");
      expect(files.map((f) => f.path)).toEqual(paths.map((p) => p.split("\t")[2]));
      expect(moved).toEqual([]);
      expect(calls).toEqual([["diff", "--numstat", "--no-renames", "p", "c"]]);
    }
    expect(mayHoldLayoutMoves(["apps/reader/x", "src/apps/reader/y"])).toBe(false);
    expect(mayHoldLayoutMoves(["apps/reader/x", "src/apps/reader/x"])).toBe(true);
  });
});

describe("the rules read both layouts alike", () => {
  it("a page cause matches its app's source and the packages in either layout, and an endpoint by its route", () => {
    const OLD = pr(20, ["apps/reader/src/routes/+page.svelte", "packages/svelte/course/src/tree.ts"]);
    const NEW = pr(22, ["src/apps/reader/src/routes/+page.svelte", "src/services/course/src/tree.ts"]);
    const SHARED = pr(23, ["src/ui/components/src/content/Card.svelte"]);
    const CLI = pr(24, ["src/apps/cli/src/main.ts"]);
    const reader = cause(h("dom", "reader:home", "reader:home: semantic DOM differs (+1 −1 lines at line 2)"));
    expect(byPath(reader, [OLD, NEW, SHARED, CLI]).map((p) => [p.pr, p.files, p.direct])).toEqual([
      [20, 2, 1],
      [22, 2, 1],
      // The tutors program was packages/jsr/tutors-cli: still a package, not an app.
      [23, 1, 0],
      [24, 1, 0]
    ]);
    const sbom = cause(h("sbom", "reader/minipass", "reader: package removed: minipass@7.1.2"));
    expect(byPath(sbom, [pr(30, ["src/apps/reader/package.json"]), pr(31, ["src/course/model/package.json"]), pr(32, ["apps/time/package.json"])]).map((p) => [p.pr, p.direct])).toEqual([
      [30, 1],
      [31, 0],
      [32, 0]
    ]);
    const net = h("network", "POST /api/courses/visit", "reader:course: new request on b: POST /api/courses/visit");
    for (const f of ["apps/reader/src/routes/api/courses/visit/+server.ts", "src/apps/reader/src/routes/api/courses/visit/+server.ts"]) expect(byRoute(net, [pr(40, [f])]).map((p) => p.pr)).toEqual([40]);
  });

  it("package, app churn, production code and changelog section are the same for a file in either layout", () => {
    const files = [
      { path: "apps/reader/src/a.ts", added: 3, deleted: 1 },
      { path: "src/apps/reader/src/b.ts", added: 5, deleted: 0 },
      { path: "src/apps/time/src/c.ts", added: 7, deleted: 0 }
    ];
    expect(appChurn(files, "reader")).toBe(9);
    expect(appChurn(files, "time")).toBe(7);
    const pairs: [string, string][] = [
      ["apps/reader/src/a.ts", "src/apps/reader/src/a.ts"],
      ["packages/jsr/model/src/m.ts", "src/course/model/src/m.ts"],
      ["packages/svelte/connect/src/c.ts", "src/services/identity/connect/src/c.ts"],
      ["supabase/migrations/1.sql", "operate/supabase/migrations/1.sql"],
      ["scripts/x.ts", "tools/scripts/x.ts"]
    ];
    for (const [old, now] of pairs) {
      expect(packageOf(now)).toBe(packageOf(old));
      expect(isProduction(now)).toBe(isProduction(old));
      expect(sectionOf(now)).toBe(sectionOf(old));
    }
    expect(sectionOf("src/apps/live/src/x.ts")).toBe("Live");
    expect(sectionOf("src/ui/components/src/x.svelte")).toBe("Reader");
    expect(sectionOf("src/course/generator/src/x.ts")).toBe("Shared Packages");
    expect(sectionOf("operate/observability/x.yaml")).toBe("Infrastructure");
  });

  it("a lock whose importers moved moves no dependency: only a real bump is one", () => {
    const lock = (importer: string, foo: string) => `lockfileVersion: '9.0'\n\nimporters:\n\n  ${importer}:\n    dependencies:\n      foo:\n        specifier: ^${foo}\n        version: ${foo}\n`;
    expect(lockDelta(parseLock(lock("apps/reader", "1.0.0")), parseLock(lock("src/apps/reader", "1.0.0")))).toEqual([]);
    expect(lockDelta(parseLock(lock("apps/reader", "1.0.0")), parseLock(lock("src/apps/reader", "2.0.0")))).toEqual([{ kind: "major", name: "foo", importer: "src/apps/reader", from: "1.0.0", to: "2.0.0" }]);
  });
});

/**
 * A small mono-repo that spans the move: three releases touching apps/reader/src/hot.ts (a hotspot), then v1.0.3..v1.1.0
 * holds #20 (18.0.0 layout), #21 (the move, squashed: every file renamed, one with an import rewritten, the lock's
 * importers renamed) and #22 (the new layout).
 */
function spanningRepo(): string {
  const dir = mkdtempSync(join(tmpdir(), "harness-layout-span-"));
  const put = (path: string, text: string) => {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  };
  const lines = (n: number, p: string) => Array.from({ length: n }, (_, i) => `export const ${p}${i} = ${i};`).join("\n") + "\n";
  const lock = (importer: string) => `lockfileVersion: '9.0'\n\nimporters:\n\n  ${importer}:\n    dependencies:\n      foo:\n        specifier: ^1.0.0\n        version: 1.0.0\n`;
  const commit = (message: string, who = BOB) => {
    git(dir, ["add", "-A"], who);
    git(dir, ["commit", "-q", "-m", message], who);
  };
  git(dir, ["init", "-q", "-b", "main"]);
  put("apps/reader/src/hot.ts", lines(4, "hot"));
  put("apps/reader/src/routes/api/visit/+server.ts", lines(30, "visit"));
  put("apps/time/src/time.ts", lines(30, "time"));
  put("packages/svelte/course/src/tree.ts", `import { x } from "../../../jsr/model/src/model.ts";\n${lines(30, "tree")}`);
  put("packages/jsr/model/src/model.ts", lines(30, "model"));
  put("supabase/migrations/001_init.sql", "create table t (id int);\n");
  put("pnpm-lock.yaml", lock("apps/reader"));
  put("Dockerfile", "FROM node:22\n");
  commit("initial");
  git(dir, ["tag", "v1.0.0"]);
  for (const n of [1, 2, 3]) {
    put("apps/reader/src/hot.ts", lines(4, `hot${n}_`));
    commit(`fix(reader): hot path (#${n})`);
    git(dir, ["tag", `v1.0.${n}`]);
  }
  put("apps/reader/src/hot.ts", lines(4, "hot20_"));
  commit("fix(reader): before the move (#20)");
  for (const [from, to] of [["apps", "src/apps"], ["packages/svelte/course", "src/services/course"], ["packages/jsr/model", "src/course/model"], ["supabase", "operate/supabase"]] as const) {
    mkdirSync(dirname(join(dir, to)), { recursive: true });
    git(dir, ["mv", from, to]);
  }
  put("src/services/course/src/tree.ts", `import { x } from "../../../course/model/src/model.ts";\n${lines(30, "tree")}`);
  put("pnpm-lock.yaml", lock("src/apps/reader"));
  commit("chore(repo): the rung 10 layout (#21)");
  put("src/apps/reader/src/hot.ts", lines(4, "hot22_"));
  put("src/apps/reader/src/routes/api/visit/+server.ts", lines(31, "visit"));
  commit("fix(reader): after the move (#22)");
  git(dir, ["tag", "v1.1.0"]);
  return dir;
}

describe("a comparison that spans the move (harness changes on a real git repository)", () => {
  it("the move PR keeps only what it changed: no pure rename makes it a suspect, the PRs on either side are found by the same rules", async () => {
    const dir = spanningRepo();
    const { changes } = await runChanges({ a: "1.0.3", b: "1.1.0", monorepo: dir, history: 3 }, { reviews: { approved: async () => true }, env: {} });
    const move = changes.prs.find((p) => p.pr === 21)!;
    // Six files moved: five unchanged, one with its import rewritten on the way; the lock changed in place.
    expect(move.moved).toBe(5);
    expect(move.files).toEqual(["pnpm-lock.yaml", "src/services/course/src/tree.ts"]);
    expect(move.churn).toBe(4);
    expect(changes.prs.find((p) => p.pr === 20)!.moved).toBeUndefined();

    const reader = cause(h("dom", "reader:home", "reader:home: semantic DOM differs (+1 −1 lines at line 2)"));
    // The PRs on either side of the move are matched by the same rule. The move edited a shared package (an import), so
    // it is a lead there, after the PRs that changed the reader itself; its unchanged renames name it for nothing.
    expect(byPath(reader, changes.prs).map((p) => [p.pr, p.direct])).toEqual([
      [22, 2],
      [20, 1],
      [21, 0]
    ]);
    const time = cause(h("dom", "time:home", "time:home: semantic DOM differs (+1 −1 lines at line 2)"));
    expect(byPath(time, changes.prs).map((p) => [p.pr, p.direct])).toEqual([[21, 0]]);
    const image = cause(h("image-manifest", "reader", "reader: layer added"));
    expect(byPath(image, changes.prs)).toEqual([]);
    const visit = h("network", "POST /api/visit", "reader:course: new request on b: POST /api/visit");
    expect(byRoute(visit, changes.prs).map((p) => p.pr)).toEqual([22]);

    // hot.ts is a hotspot from the history in the 18.0.0 layout, and #22 touches it at its new path.
    expect(changes.prs.find((p) => p.pr === 22)!.hotspotsTouched).toEqual(["src/apps/reader/src/hot.ts"]);
    // The reader's churn across the release is the lines changed (hot.ts rewritten, 4 + 4; one line added to the
    // endpoint), not every moved file counted twice.
    const readerChurn = changes.signals.churn.status === "measured" ? changes.signals.churn.apps.find((a) => a.app === "reader") : undefined;
    expect(readerChurn?.churn).toBe(9);
  });

  it("the same repository before the move is read as before", async () => {
    const dir = spanningRepo();
    const { changes } = await runChanges({ a: "1.0.1", b: "1.0.3", monorepo: dir, history: 1 }, { reviews: { approved: async () => true }, env: {} });
    expect(changes.prs.map((p) => [p.pr, p.files, p.moved])).toEqual([
      [2, ["apps/reader/src/hot.ts"], undefined],
      [3, ["apps/reader/src/hot.ts"], undefined]
    ]);
  });
});

describe("validate, in a checkout of either layout", () => {
  const NPM_TEMPLATE = "export const netlifyToml = `[build]\n  command = \"npx --yes tutors@5 validate && npx --yes tutors@5 build\"\n  publish = \"json\"\n`;\n";
  const checkout = (layout: "packages" | "src") => {
    const dir = mkdtempSync(join(tmpdir(), `harness-validate-${layout}-`));
    const template = inLayout(TEMPLATE, layout);
    mkdirSync(join(dir, dirname(template)), { recursive: true });
    writeFileSync(join(dir, template), NPM_TEMPLATE);
    mkdirSync(join(dir, "node_modules/tsx/dist"), { recursive: true });
    writeFileSync(join(dir, "node_modules/tsx/dist/cli.mjs"), "");
    return dir;
  };
  const registry = (directory: string) =>
    (async () => ({ ok: true, status: 200, json: async () => ({ "dist-tags": { latest: "5.5.0" }, versions: { "5.5.0": { repository: { type: "git", url: "git+https://github.com/tutors-sdk/tutors-mono-repo.git", directory } } } }) })) as never;

  it("deploy reads the template, and forecast runs main's validate, where the checkout keeps them", async () => {
    for (const layout of ["packages", "src"] as const) {
      const dir = checkout(layout);
      const lines: string[] = [];
      expect(await validateCommand("deploy", { candidate: dir }, { home: dir, log: (l) => lines.push(l), fetch: registry("packages/npm/tutors") }), layout).toBe(0);
      expect(lines.join("\n")).toContain("npx --yes tutors@5 validate");
      expect(mainValidator(dir, "/c")).toEqual({ program: process.execPath, args: [join(dir, "node_modules/tsx/dist/cli.mjs"), join(dir, inLayout(CREATE_MAIN, layout)), "validate", "/c", "--format", "json"] });
    }
    expect(inLayout(CREATE_MAIN, "src")).toBe("src/course/creation/main.ts");
  });

  it("the tutors program published from either directory is the Tutors program", async () => {
    for (const directory of ["packages/npm/tutors", "src/apps/cli/npm/tutors"]) {
      const r = await resolveNpm({ spec: "tutors@5", name: "tutors", range: "5" }, registry(directory), true);
      expect(r, directory).toMatchObject({ version: "5.5.0", hasValidate: true });
    }
    expect((await resolveNpm({ spec: "tutors@5", name: "tutors", range: "5" }, registry("elsewhere"), true)).hasValidate).toBe(false);
  });

  it("channel reads 18.0.0's template and a restructured tag's, in one run", async () => {
    expect(CHANNEL_TEMPLATES).toEqual(["src/course/rules/src/templates.ts", TEMPLATE, "src/course/creation/src/templates.ts", "packages/jsr/create/src/templates.ts"]);
    const show = (ref: string, path: string) => ((ref === "18.0.0" && path === TEMPLATE) || (ref === "19.0.0" && path === "src/course/rules/src/templates.ts") ? NPM_TEMPLATE : undefined);
    const out = join(mkdtempSync(join(tmpdir(), "harness-channel-")), "channel.json");
    expect(await validateCommand("channel", { monorepo: ".", a: "18.0.0", b: "19.0.0", out }, { home: ".", log: () => {}, show, fetch: registry("src/apps/cli/npm/tutors") })).toBe(0);
    const written = JSON.parse(readFileSync(out, "utf8")) as { a: { channel: string }; b: { channel: string }; moved: boolean; deploy?: { ok: boolean } };
    expect([written.a.channel, written.b.channel, written.moved]).toEqual(["npm", "npm", false]);
    expect(written.deploy?.ok).toBe(true);
  });
});

describe("Main to RC finds production's pin in main's layout", () => {
  it("the restructured overlay first, 18.0.0's when main has only that, and says so when it has neither", async () => {
    const asked: string[] = [];
    const main = (files: Record<string, string>) => async (path: string) => (asked.push(path), files[path]);
    expect(await readerOverlay(main({ "operate/deploy/k8s/overlays/reader/kustomization.yaml": "newTag: 19.0.0" }))).toBe("newTag: 19.0.0");
    expect(asked).toEqual(["operate/deploy/k8s/overlays/reader/kustomization.yaml"]);
    expect(await readerOverlay(main({ "deploy/k8s/overlays/reader/kustomization.yaml": "newTag: 18.0.0" }))).toBe("newTag: 18.0.0");
    await expect(readerOverlay(main({}))).rejects.toThrow(/has none of operate\/deploy\/k8s\/overlays\/reader\/kustomization\.yaml, deploy\/k8s/);
  });
});

const MONO = process.env.HARNESS_MONOREPO_DIR;
const PATH_MAP = MONO ? join(MONO, "tools/scripts/restructure/path-map.mjs") : "";
const hasMono = !!MONO && existsSync(PATH_MAP);
const monoGit = (args: string[]) => execFileSync("git", args, { cwd: MONO!, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });

describe.runIf(hasMono)("against a checkout of the mono-repo's restructure (HARNESS_MONOREPO_DIR)", () => {
  it("the map is the mono-repo's own", async () => {
    const theirs = (await import(pathToFileURL(PATH_MAP).href)) as { MOVES: [string, string][] };
    expect([...MOVES].map(([a, b]) => [a, b])).toEqual(theirs.MOVES);
  });

  it("every 18.0.0 path reads as itself, and every path of the restructured tree goes back where it came from", () => {
    const old = monoGit(["ls-tree", "-r", "--name-only", "v18.0.0"]).split("\n").filter(Boolean);
    expect(old.filter((p) => toOld(p) !== p)).toEqual([]);
    const now = monoGit(["ls-tree", "-r", "--name-only", "HEAD"]).split("\n").filter(Boolean);
    expect(now.filter((p) => toNew(toOld(p)) !== p)).toEqual([]);
    expect(layoutOfTree(MONO!)).toBe("src");
  });

  it("the move's diff: the unchanged renames are left out, nothing is in both layouts", () => {
    const base = monoGit(["merge-base", "HEAD", "origin/main"]).trim();
    const { files, moved } = diffFiles((args) => monoGit(args), base, "HEAD");
    expect(moved.length / 2).toBeGreaterThan(500);
    const paths = new Set(files.map((f) => f.path));
    expect(files.filter((f) => toOld(f.path) !== f.path && paths.has(toOld(f.path))).map((f) => f.path)).toEqual([]);
  });
});
