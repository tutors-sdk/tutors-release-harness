/**
 * `harness validate deploy|forecast|channel` (since 1.63.0; npm and channel since 1.67.0, docs/validate-forecast.md).
 * JSR and npm are a fake fetch and the validators are a fake runner here; the workflow (validate-forecast.yml) is the
 * run against the registries, real course sources and the mono-repo's own validate.
 */
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";
import type { FetchLike } from "../src/course/capture.ts";
import { loadValidateCorpus, ValidateCorpusError, VALIDATE_CORPUS_FILE } from "../src/validate/corpus.ts";
import { CHECKOUT_TSX, CREATE_MAIN, DENO_PIN, deployText, mainValidator, TEMPLATE, validateCommand, type ValidatorRun } from "../src/validate/command.ts";
import { buildCommand, channelOf, channelShift, channelShiftText, checkDeployCommand } from "../src/validate/deploy.ts";
import { npmSpecs, resolveNpm } from "../src/validate/npm.ts";
import { buildForecast, causesOf, forecastCourse, forecastFails, forecastText, type Finding } from "../src/validate/forecast.ts";
import { jsrSpecs, pick, resolveJsr, satisfies } from "../src/validate/jsr.ts";

const ROOT = resolve(import.meta.dirname, "..");
const tmp = () => mkdtempSync(join(tmpdir(), "harness-validate-"));

const TEMPLATE_TEXT = `export const netlifyToml = \`# Build & publish
[build]
  command = "deno run -A jsr:@tutors/tutors-create@^5.4.0 validate && deno run -A jsr:@tutors/tutors"
  publish = "json"
\`;
`;

/** jsr.io as a map from URL to JSON; anything else is a 404. */
const jsr =
  (pages: Record<string, unknown>): FetchLike =>
  async (url) =>
    url in pages ? new Response(JSON.stringify(pages[url]), { status: 200 }) : new Response("not found", { status: 404 });

const versions = (...vs: string[]) => Object.fromEntries(vs.map((v) => [v, { createdAt: "2026-11-01T00:00:00Z" }]));
const today = jsr({
  "https://jsr.io/@tutors/tutors-create/meta.json": { latest: "5.3.0", versions: versions("5.2.4", "5.3.0") },
  "https://jsr.io/@tutors/tutors/meta.json": { latest: "5.3.0", versions: versions("5.3.0") }
});
const published = jsr({
  "https://jsr.io/@tutors/tutors-create/meta.json": { latest: "5.4.1", versions: versions("5.3.0", "5.4.0", "5.4.1", "6.0.0-rc.1") },
  "https://jsr.io/@tutors/tutors-create/5.4.1_meta.json": { exports: { ".": "./main.ts", "./validate": "./src/validate-cli.ts" } },
  "https://jsr.io/@tutors/tutors/meta.json": { latest: "5.3.0", versions: versions("5.3.0") }
});

describe("jsr: what a specifier in the deploy command resolves to", () => {
  it("finds every jsr: specifier once, with or without a range", () => {
    expect(jsrSpecs("deno run -A jsr:@tutors/tutors-create@^5.4.0 validate && deno run -A jsr:@tutors/tutors && x jsr:@tutors/tutors").map((s) => [s.name, s.range])).toEqual([
      ["tutors-create", "^5.4.0"],
      ["tutors", ""]
    ]);
    expect(buildCommand(TEMPLATE_TEXT)).toBe("deno run -A jsr:@tutors/tutors-create@^5.4.0 validate && deno run -A jsr:@tutors/tutors");
  });

  it("reads ranges as Deno does: caret, tilde, partial and exact; pre-releases never match", () => {
    expect(satisfies("5.4.1", "^5.4.0")).toBe(true);
    expect(satisfies("5.3.0", "^5.4.0")).toBe(false);
    expect(satisfies("6.0.0", "^5.4.0")).toBe(false);
    expect(satisfies("0.4.9", "^0.4.0")).toBe(true);
    expect(satisfies("0.5.0", "^0.4.0")).toBe(false);
    expect(satisfies("5.4.9", "~5.4.0")).toBe(true);
    expect(satisfies("5.5.0", "~5.4.0")).toBe(false);
    expect(satisfies("5.9.0", "5")).toBe(true);
    expect(satisfies("5.4.3", "5.4")).toBe(true);
    expect(satisfies("5.5.0", "5.4")).toBe(false);
    expect(satisfies("5.4.0", "5.4.0")).toBe(true);
    expect(satisfies("5.4.1", "5.4.0")).toBe(false);
    expect(satisfies("6.0.0-rc.1", "")).toBe(false);
    expect(pick(["5.3.0", "5.4.0", "5.4.10", "5.4.9", "6.0.0"], "^5.4.0")).toBe("5.4.10");
    expect(pick(["5.3.0"], "^5.4.0")).toBeUndefined();
  });

  it("today: JSR has no tutors-create in ^5.4.0, so the deploy command cannot run", async () => {
    const check = await checkDeployCommand(TEMPLATE_TEXT, today);
    expect(check.ok).toBe(false);
    expect(check.channel).toBe("jsr");
    expect(check.specs[0]).toEqual({ spec: "jsr:@tutors/tutors-create@^5.4.0", registry: "jsr", latest: "5.3.0", problem: "JSR has no version of @tutors/tutors-create in ^5.4.0 (latest 5.3.0)" });
    expect(check.specs[1]).toMatchObject({ spec: "jsr:@tutors/tutors", version: "5.3.0" });
    expect(deployText(check)).toContain("FAIL jsr:@tutors/tutors-create@^5.4.0 (jsr)");
    expect(deployText(check)).toContain("until JSR has what the command names");
  });

  it("once published: the highest version in range, and it has validate", async () => {
    const check = await checkDeployCommand(TEMPLATE_TEXT, published);
    expect(check.ok).toBe(true);
    expect(check.specs[0]).toMatchObject({ version: "5.4.1", hasValidate: true });
    expect(deployText(check)).toContain("Every course built from the template can deploy.");
  });

  it("a version in range without the validate export cannot run `validate` either", async () => {
    const r = await resolveJsr(jsrSpecs("jsr:@tutors/tutors-create@5")[0]!, jsr({
      "https://jsr.io/@tutors/tutors-create/meta.json": { latest: "5.3.0", versions: versions("5.3.0") },
      "https://jsr.io/@tutors/tutors-create/5.3.0_meta.json": { exports: { ".": "./main.ts", "./scaffolder": "./src/scaffolder.ts" } }
    }), true);
    expect(r).toMatchObject({ version: "5.3.0", hasValidate: false, problem: "@tutors/tutors-create 5.3.0, which jsr:@tutors/tutors-create@5 resolves to, has no validate command" });
  });

  it("a package JSR does not have, and a JSR that is down", async () => {
    expect((await resolveJsr(jsrSpecs("jsr:@tutors/course-rules@^0.1.0")[0]!, today)).problem).toBe("JSR has no package @tutors/course-rules");
    await expect(resolveJsr(jsrSpecs("jsr:@tutors/tutors")[0]!, async () => new Response("", { status: 503 }))).rejects.toThrow("answered 503");
  });
});

const NPM_TEMPLATE_TEXT = `export const netlifyToml = \`[build]
  command = "npx --yes tutors@5 validate && npx --yes tutors@5 build"
  publish = "json"
\`;
`;

/** registry.npmjs.org's packument for tutors: Eamonn's 2022 generator, then the Tutors program from 5.4.0 (mono-repo #641). */
const tutorsPackument = (...program: string[]) => ({
  "dist-tags": { latest: program.at(-1) ?? "1.7.0" },
  versions: {
    "1.7.0": { repository: { type: "git", url: "git+https://github.com/edeleastar/tutor.git" } },
    ...Object.fromEntries(program.map((v) => [v, { repository: { type: "git", url: "git+https://github.com/tutors-sdk/tutors-mono-repo.git", directory: "packages/npm/tutors" } }]))
  },
  time: { "1.7.0": "2022-03-01T00:00:00.000Z", ...Object.fromEntries(program.map((v) => [v, "2026-12-13T16:50:44.214Z"])) }
});
const npmBefore = jsr({ "https://registry.npmjs.org/tutors": tutorsPackument() });
const npmToday = jsr({ "https://registry.npmjs.org/tutors": tutorsPackument("5.4.0") });

describe("npm: what the template's npx runs (mono-repo 18.0.0, #641)", () => {
  it("finds every npx package once, with its range, past --yes", () => {
    expect(npmSpecs("npx --yes tutors@5 validate && npx --yes tutors@5 build && npx -y @scope/x@^1.2.0 && npx cowsay").map((s) => [s.spec, s.name, s.range])).toEqual([
      ["tutors@5", "tutors", "5"],
      ["@scope/x@^1.2.0", "@scope/x", "^1.2.0"],
      ["cowsay", "cowsay", ""]
    ]);
    expect(channelOf("npx --yes tutors@5 validate && npx --yes tutors@5 build")).toBe("npm");
    expect(channelOf("deno run -A jsr:@tutors/tutors")).toBe("jsr");
    expect(channelOf("deno run -A jsr:@tutors/tutors && npx tutors@5 build")).toBe("both");
    expect(channelOf("make")).toBe("none");
  });

  it("before 5.4.0 was published, tutors@5 resolves to nothing: the 1.x tutors is another program", async () => {
    const check = await checkDeployCommand(NPM_TEMPLATE_TEXT, npmBefore);
    expect(check).toMatchObject({ channel: "npm", ok: false });
    expect(check.specs).toEqual([{ spec: "tutors@5", registry: "npm", latest: "1.7.0", problem: "npm has no version of tutors in 5 (latest 1.7.0)" }]);
    expect(deployText(check)).toContain("until npm has what the command names");
  });

  it("today: tutors 5.4.0 is the Tutors program, so it has validate and a course can deploy", async () => {
    const check = await checkDeployCommand(NPM_TEMPLATE_TEXT, npmToday);
    expect(check.ok).toBe(true);
    expect(check.specs[0]).toMatchObject({ registry: "npm", version: "5.4.0", hasValidate: true, published: "2026-12-13T16:50:44.214Z" });
    expect(deployText(check)).toContain("ok   tutors@5 (npm) -> 5.4.0 (has validate)");
  });

  it("a version from outside the mono-repo is not the Tutors program, a missing package, an npm that is down", async () => {
    const r = await resolveNpm(npmSpecs("npx tutors@1")[0]!, npmToday, true);
    expect(r).toMatchObject({ version: "1.7.0", hasValidate: false });
    expect(r.problem).toContain("is not the Tutors program");
    expect((await resolveNpm(npmSpecs("npx nope")[0]!, npmToday)).problem).toBe("npm has no package nope");
    await expect(resolveNpm(npmSpecs("npx tutors")[0]!, async () => new Response("", { status: 503 }))).rejects.toThrow("answered 503");
  });

  it("channel: 17.1.0 on JSR, 18.0.0 on npm is a move, explained by #641", async () => {
    const shift = channelShift({ ref: "17.1.0", template: TEMPLATE_TEXT }, { ref: "18.0.0", template: NPM_TEMPLATE_TEXT });
    expect(shift).toMatchObject({ moved: true, a: { channel: "jsr" }, b: { channel: "npm", command: "npx --yes tutors@5 validate && npx --yes tutors@5 build" } });
    const text = channelShiftText(shift, await checkDeployCommand(NPM_TEMPLATE_TEXT, npmToday));
    expect(text).toContain("The course tools moved from JSR, run by Deno to npm, run by Node (npx) between 17.1.0 and 18.0.0.");
    expect(text).toContain("Explained: mono-repo #641 (issue #640, released in 18.0.0)");
    expect(text).toContain("- ok tutors@5 (npm) -> 5.4.0, published 2026-12-13, has validate");
    expect(text).toContain("A course built from 18.0.0's template can deploy today.");
    const same = channelShiftText(channelShift({ ref: "18.0.0", template: NPM_TEMPLATE_TEXT }, { ref: "18.1.0", template: NPM_TEMPLATE_TEXT }));
    expect(same).toContain("come from npm, run by Node (npx) at both 18.0.0 and 18.1.0");
    expect(channelShiftText(channelShift({ ref: "a", template: "" }, { ref: "b", template: NPM_TEMPLATE_TEXT }))).toContain("Unexplained: no known mono-repo change names this move.");
  });
});

const f = (rule: string, severity: Finding["severity"], path: string): Finding => ({ rule, severity, path, message: `${rule} ${path}` });

describe("forecast: every difference under the rule that made it", () => {
  it("a new error on one course, a warning gone on another: two causes, one course newly stopped", () => {
    const courses = [
      forecastCourse("reference-course", "a".repeat(40), { findings: [f("V009", "warn", "x.md")] }, { findings: [f("V009", "warn", "x.md"), f("V004", "error", "book-c/talk.md"), f("V004", "error", "book-d/talk.md")] }),
      forecastCourse("python", "b".repeat(40), { findings: [f("V011", "warn", "netlify.toml")] }, { findings: [] }),
      forecastCourse("agile", "c".repeat(40), { findings: [f("V002", "error", "reference-5")] }, { findings: [f("V002", "error", "reference-5")] })
    ];
    expect(causesOf(courses)).toEqual([
      { rule: "V004", added: 2, removed: 0, newErrors: 2, courses: ["reference-course"] },
      { rule: "V011", added: 0, removed: 1, newErrors: 0, courses: ["python"] }
    ]);
    const forecast = buildForecast({ spec: "jsr:@tutors/tutors-create@^5.4.0", version: "5.4.1" }, { dir: "/m", sha: "1d8e90c0" }, courses);
    expect(forecast.stopped).toEqual(["reference-course", "agile"]);
    expect(forecast.newlyStopped).toEqual(["reference-course"]);
    expect(forecastFails(forecast)).toBe(true);
    const text = forecastText(forecast);
    expect(text).toContain("main 1d8e90c against what lecturers run today, jsr:@tutors/tutors-create@^5.4.0 (5.4.1)");
    expect(text).toContain("Main's validate would stop 2 of 3 courses deploying: reference-course, agile.");
    expect(text).toContain("Newly stopped (they deploy under production's validate): reference-course.");
    expect(text).toContain("3 differences from production, from 2 rules:");
    expect(text).toContain("  V004: +2 (2 new errors) on reference-course");
    expect(text).toContain("  V011: -1 on python");
  });

  it("nothing to compare when production cannot run validate: main's findings stand alone, and --strict has nothing to hold", () => {
    const problem = "JSR has no version of @tutors/tutors-create in ^5.4.0 (latest 5.3.0)";
    const forecast = buildForecast({ spec: "jsr:@tutors/tutors-create@^5.4.0", problem }, { dir: "/m" }, [
      forecastCourse("reference-course", "a".repeat(40), { problem }, { findings: [f("V004", "error", "t.md")] })
    ]);
    expect(forecast.causes).toEqual([]);
    expect(forecast.stopped).toEqual(["reference-course"]);
    expect(forecast.newlyStopped).toEqual([]);
    expect(forecastFails(forecast)).toBe(false);
    const text = forecastText(forecast);
    expect(text).toContain("  reference-course: main 1 error, 1 finding\n");
    expect(text).toContain("Production cannot run validate, so there is nothing to compare");
  });

  it("the same findings on both sides", () => {
    const forecast = buildForecast({ spec: "s", version: "5.4.0" }, { dir: "/m" }, [forecastCourse("python", "b".repeat(40), { findings: [] }, { findings: [] })]);
    expect(forecastText(forecast)).toContain("Main's validate lets every corpus course deploy.\nMain and production report the same findings on every course.");
  });
});

describe("the validate corpus", () => {
  it("names real course sources, each pinned by a full commit and with a reason", () => {
    const corpus = loadValidateCorpus(resolve(ROOT, VALIDATE_CORPUS_FILE));
    expect(corpus.map((c) => c.name)).toEqual(["reference-course", "python", "web-dev-2-2022", "mobile-app-dev-oth", "agile-soft-dev-2013"]);
  });

  it("refuses a short commit, a repeated name and a missing reason", () => {
    const dir = tmp();
    const write = (body: string) => {
      writeFileSync(join(dir, "c.yaml"), body);
      return () => loadValidateCorpus(join(dir, "c.yaml"));
    };
    expect(write("courses:\n  - { name: a, repo: https://github.com/o/a, commit: abc, why: a good reason }\n")).toThrow(/commit: a full 40-character/);
    const c = "a".repeat(40);
    expect(write(`courses:\n  - { name: a, repo: https://github.com/o/a, commit: ${c}, why: a good reason }\n  - { name: a, repo: https://github.com/o/b, commit: ${c}, why: a good reason }\n`)).toThrow(ValidateCorpusError);
    expect(write(`courses:\n  - { name: a, repo: https://github.com/o/a, commit: ${c}, why: no }\n`)).toThrow(/say why/);
  });
});

describe("harness validate", () => {
  const checkout = () => {
    const dir = tmp();
    mkdirSync(join(dir, "packages/jsr/course-rules/src"), { recursive: true });
    writeFileSync(join(dir, TEMPLATE), TEMPLATE_TEXT);
    writeFileSync(join(dir, DENO_PIN), "2.5.6\n");
    return dir;
  };
  /** A checkout after mono-repo #641: the npm template, no Deno pin, and tsx installed. */
  const npmCheckout = (tsx = true) => {
    const dir = tmp();
    mkdirSync(join(dir, "packages/jsr/course-rules/src"), { recursive: true });
    writeFileSync(join(dir, TEMPLATE), NPM_TEMPLATE_TEXT);
    if (tsx) {
      mkdirSync(join(dir, "node_modules/tsx/dist"), { recursive: true });
      writeFileSync(join(dir, CHECKOUT_TSX), "");
    }
    return dir;
  };
  const corpusFile = () => {
    const dir = tmp();
    writeFileSync(join(dir, "c.yaml"), `courses:\n  - { name: ref, repo: https://github.com/o/ref, commit: ${"a".repeat(40)}, why: the reference course }\n`);
    return join(dir, "c.yaml");
  };

  it("deploy: exit 1 and the reason when the template's command cannot run; exit 0 once it can", async () => {
    const lines: string[] = [];
    const out = join(tmp(), "deploy.json");
    expect(await validateCommand("deploy", { candidate: checkout(), out }, { fetch: today, log: (l) => lines.push(l), home: tmp() })).toBe(1);
    expect(lines.join("\n")).toContain("A course built from this template fails its Netlify deploy");
    expect(JSON.parse(readFileSync(out, "utf8")).ok).toBe(false);
    expect(await validateCommand("deploy", { candidate: checkout() }, { fetch: published, log: () => {}, home: tmp() })).toBe(0);
  });

  it("forecast: main from the checkout's source, production at the exact version JSR resolves; --strict fails a new error", async () => {
    const calls: string[][] = [];
    const run: ValidatorRun = (program, args) => {
      calls.push([program, ...args]);
      return args.some((a) => a.endsWith(CREATE_MAIN)) ? [f("V004", "error", "book-c/talk.md")] : [];
    };
    const deps = { fetch: published, run, materialise: () => "/work/courses/ref", log: () => {}, home: tmp() };
    const out = join(tmp(), "f.json");
    const dir = checkout();
    expect(await validateCommand("forecast", { candidate: dir, corpus: corpusFile(), out }, deps)).toBe(0);
    expect(calls[0]).toEqual(["deno", "run", "-A", "--quiet", "jsr:@tutors/tutors-create@5.4.1", "validate", "/work/courses/ref", "--format", "json"]);
    expect(calls[1]).toEqual(["deno", "run", "-A", "--quiet", "--no-check", "--no-lock", join(dir, CREATE_MAIN), "validate", "/work/courses/ref", "--format", "json"]);
    const written = JSON.parse(readFileSync(out, "utf8"));
    expect(written.newlyStopped).toEqual(["ref"]);
    expect(written.causes).toEqual([{ rule: "V004", added: 1, removed: 0, newErrors: 1, courses: ["ref"] }]);
    expect(await validateCommand("forecast", { candidate: dir, corpus: corpusFile(), out, strict: true }, deps)).toBe(1);
  });

  it("deploy and forecast after #641: npm's tutors as production under npx, main under Node with the checkout's tsx", async () => {
    expect(await validateCommand("deploy", { candidate: npmCheckout() }, { fetch: npmBefore, log: () => {}, home: tmp() })).toBe(1);
    expect(await validateCommand("deploy", { candidate: npmCheckout() }, { fetch: npmToday, log: () => {}, home: tmp() })).toBe(0);
    const calls: string[][] = [];
    const run: ValidatorRun = (program, args) => {
      calls.push([program, ...args]);
      return [];
    };
    const dir = npmCheckout();
    const out = join(tmp(), "f.json");
    expect(await validateCommand("forecast", { candidate: dir, corpus: corpusFile(), out }, { fetch: npmToday, run, materialise: () => "/work/courses/ref", log: () => {}, home: tmp() })).toBe(0);
    expect(calls[0]).toEqual(["npx", "--yes", "tutors@5.4.0", "validate", "/work/courses/ref", "--format", "json"]);
    expect(calls[1]).toEqual([process.execPath, join(dir, CHECKOUT_TSX), join(dir, CREATE_MAIN), "validate", "/work/courses/ref", "--format", "json"]);
    expect(JSON.parse(readFileSync(out, "utf8")).production).toMatchObject({ spec: "npm:tutors@5", version: "5.4.0" });
    expect(mainValidator(npmCheckout(false), "/c")).toEqual({ problem: `the checkout has no ${CHECKOUT_TSX}: run pnpm install in it` });
    expect(await validateCommand("forecast", { candidate: npmCheckout(false), corpus: corpusFile(), out }, { fetch: npmToday, run, materialise: () => "/c", log: () => {}, home: tmp() })).toBe(1);
  });

  it("channel: the move between two tags, read from the mono-repo by git, and the candidate resolved today", async () => {
    const lines: string[] = [];
    // 17.1.0 has no course-rules template yet: its netlify.toml is the creator's.
    const show = (ref: string, path: string) => (ref === "17.1.0" ? (path === TEMPLATE ? undefined : TEMPLATE_TEXT) : ref === "18.0.0" && path === TEMPLATE ? NPM_TEMPLATE_TEXT : undefined);
    const out = join(tmp(), "channel.json");
    expect(await validateCommand("channel", { monorepo: "/m", a: "17.1.0", b: "18.0.0", out }, { fetch: npmToday, show, log: (l) => lines.push(l), home: tmp() })).toBe(0);
    expect(lines.join("\n")).toContain("moved from JSR, run by Deno to npm, run by Node (npx)");
    expect(JSON.parse(readFileSync(out, "utf8"))).toMatchObject({ moved: true, deploy: { ok: true, channel: "npm" } });
    expect(await validateCommand("channel", { monorepo: "/m", a: "17.1.0", b: "19.0.0" }, { fetch: npmToday, show, log: (l) => lines.push(l), home: tmp() })).toBe(0);
    expect(lines.at(-1)).toContain("no template found");
    expect(await validateCommand("channel", { monorepo: "/m", a: "17.1.0" }, { fetch: npmToday, show, log: () => {}, home: tmp() })).toBe(2);
  });

  it("forecast: exit 1 when main's validate cannot run on a course", async () => {
    const run: ValidatorRun = () => {
      throw new Error("Couldn't read the course folder");
    };
    expect(await validateCommand("forecast", { candidate: checkout(), corpus: corpusFile(), out: join(tmp(), "f.json") }, { fetch: today, run, materialise: () => "/c", log: () => {}, home: tmp() })).toBe(1);
  });

  it("usage: no checkout, not a checkout, a bad --production, an unknown subcommand", async () => {
    const deps = { fetch: today, log: () => {}, home: tmp() };
    expect(await validateCommand("deploy", {}, deps)).toBe(2);
    expect(await validateCommand("deploy", { candidate: tmp() }, deps)).toBe(2);
    expect(await validateCommand("forecast", { candidate: checkout(), corpus: corpusFile(), production: "latest" }, deps)).toBe(2);
    expect(await validateCommand("lint", {}, deps)).toBe(2);
  });
});
