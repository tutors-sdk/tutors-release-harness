import { describe, expect, it } from "vitest";
import { attribute } from "../src/changes/attribute.ts";
import { changelogLineOf, declarationOf, hintOf } from "../src/changes/declares.ts";
import { explainGap, hintMismatches, ledgerSentence, mismatchWords, type LedgerRun } from "../src/changes/explain.ts";
import { githubBodies, readBodies, readHeads, readTitles } from "../src/changes/github.ts";
import type { Changes, PrRisk } from "../src/changes/signals.ts";
import { buildA3, gateWhy, type KeptRun } from "../src/a3/model.ts";
import { draftClaims, draftsYaml } from "../src/claims/draft.ts";
import { foldCauses } from "../src/report/causes.ts";
import type { Hunk, RunReport } from "../src/types.ts";

// #505's own body, as GitHub returns it (trimmed): the ticked CHANGELOG line under the template's heading.
const BODY_505 = [
  "## If a student, lecturer or operator can observe the change",
  "",
  '- [x] CHANGELOG: `Screen readers announce the Preferences button as "Preferences", and the search and close buttons announce their keyboard shortcuts (axe, dom)`'
].join("\n");
const TEMPLATE = "- [ ] The CHANGELOG line (or the line to add at release time) names the artefacts it moves, e.g. `(axe, dom)`; see [Changelog Entries](../CONTRIBUTING.md#changelog-entries). Write `none` if nothing observable should differ";

describe("what a PR declares", () => {
  it("reads the hint ending a CHANGELOG entry, and refuses a parenthesis that is not artefact names", () => {
    expect(hintOf("Nav contrast raised (axe, dom) (PR #301)")).toEqual({ artefacts: ["axe", "dom"], entry: "Nav contrast raised" });
    expect(hintOf("Presence polled every 15 s (network)")).toEqual({ artefacts: ["network"], entry: "Presence polled every 15 s" });
    expect(hintOf("Raise contrast (see notes)")).toBeUndefined();
    expect(hintOf("none")).toEqual({ artefacts: [], entry: "none" });
  });

  it("reads #505's ticked CHANGELOG line from its body, and never the template's unticked example", () => {
    expect(changelogLineOf(BODY_505)).toMatch(/^Screen readers announce .* \(axe, dom\)$/);
    expect(changelogLineOf(TEMPLATE)).toBeUndefined();
    expect(changelogLineOf("<!-- CHANGELOG: `x (dom)` -->")).toBeUndefined();
    expect(declarationOf("fix(a11y): button names contain their visible text", BODY_505)).toMatchObject({ artefacts: ["axe", "dom"], source: "body" });
  });

  it("takes the title's hint first, as pnpm release:changelog does", () => {
    expect(declarationOf("fix(reader): raise nav contrast (axe, dom)", "CHANGELOG: `other (network)`")).toEqual({ artefacts: ["axe", "dom"], entry: "fix(reader): raise nav contrast", source: "title" });
    expect(declarationOf("chore: tidy", undefined)).toBeUndefined();
  });

  it("reads a body GitHub cannot give as no body, so the title alone speaks for the PR", async () => {
    const bodies = await readBodies({ body: async (n) => (n === 2 ? Promise.reject(new Error("404")) : `body ${n}`) }, [1, 2]);
    expect([...bodies]).toEqual([[1, "body 1"]]);
  });

  it("reads the title GitHub has now, in the same request as the body: #518's hint was corrected after it merged (20 Oct)", async () => {
    const asked: string[] = [];
    const source = githubBodies({
      token: "t",
      repo: "tutors-sdk/tutors-mono-repo",
      fetch: async (url) => {
        asked.push(url);
        if (url.endsWith("/2")) return { ok: false, status: 404, json: async () => ({}) };
        return { ok: true, status: 200, json: async () => ({ title: "fix(reader): locks on the server (persistence, sbom, logs)", body: "no line" }) };
      }
    });
    const titles = await readTitles(source, [518, 2]);
    expect(await source.body(518)).toBe("no line");
    expect([...titles]).toEqual([[518, "fix(reader): locks on the server (persistence, sbom, logs)"]]);
    expect(asked.filter((u) => u.endsWith("/518"))).toHaveLength(1);
    expect(await readHeads({ body: async () => "", head: async (n) => (n === 1 ? "dependabot/x" : n === 2 ? undefined : Promise.reject(new Error("404"))) }, [1, 2, 3])).toEqual(new Map([[1, "dependabot/x"]]));
    expect(await readTitles({ body: async () => "" }, [518])).toEqual(new Map());
    // The live title's hint wins over the merge commit's.
    expect(declarationOf(titles.get(518) ?? "fix(reader): locks on the server (persistence)", "no line")).toMatchObject({ artefacts: ["persistence", "sbom", "logs"], source: "title" });
  });
});

// Today's forecast (17 Oct 2026): #505 renamed "Open Theme Menu" to "Preferences"; ten dom and two focus differences.
const pr = (n: number, files: string[], body?: string): PrRisk => {
  const declares = declarationOf(`PR ${n}`, body);
  return { pr: n, sha: `${n}`.padStart(7, "0"), title: `PR ${n}`, url: `https://github.com/x/y/pull/${n}`, files, release: false, ...(declares ? { declares } : {}) } as unknown as PrRisk;
};
const changes = (...prs: PrRisk[]): Changes => ({ prs }) as unknown as Changes;
const dom = (page: string): Hunk => ({ id: `dom:${page}`, artefact: "dom", scope: page, severity: "fail", summary: `${page}: semantic DOM differs (+1 −1 lines at line 9)` });
const focus = (page: string): Hunk => ({ id: `focus:${page}`, artefact: "focus", scope: page, severity: "fail", summary: `${page}: keyboard order changed (12 stops on a, 12 on b)` });
const report = (unclaimed: Hunk[], candidate = "sha-83d4ccf"): RunReport =>
  ({ sides: { a: { reader: "quay.io/t/reader:17.0.0" }, b: { reader: `quay.io/t/reader:${candidate}` } }, compare: { unclaimed, hunks: unclaimed, matches: unclaimed.map((hunk) => ({ hunk })) } }) as unknown as RunReport;
const run = (day: number, r: RunReport, c: Changes): LedgerRun => ({ id: `d${day}`, ranAt: `2026-10-${day}T07:12:00Z`, report: r, changes: c });

const nightly = pr(504, ["patches/stryker.patch"]);
const a11y = pr(505, ["packages/svelte/ui-navigators/src/LayoutMenu.svelte", "packages/svelte/utils/i18n/src/messages/en.ts"], BODY_505);
const pages = ["catalogue:home", "live:home", "reader:search", "reference:course"];
const today = [...pages.map(dom), focus("catalogue:home"), focus("reference:course")];

describe("a difference its PR declared", () => {
  const before = run(16, report([], "sha-c867ee8"), changes());
  const now = run(17, report(today), changes(nightly, a11y));

  it("counts dom as declared by #505 and leaves focus to #505, saying its line missed it", () => {
    const e = explainGap(now, [before]);
    expect(e.declared).toMatchObject({ hunks: 4, rows: [{ pr: { pr: 505 }, hunks: 4 }] });
    expect(e.contributed.rows).toMatchObject([{ prs: [{ pr: 505 }], hunks: 2, missed: [{ pr: 505 }] }]);
    expect(e.claimed.hunks + e.declared!.hunks + e.contributed.hunks + e.unexplained.hunks).toBe(e.total);
    expect(ledgerSentence(e)).toBe("6 differences: #505 declared 4 in its CHANGELOG line; #505 contributed 2 (#505's CHANGELOG line says (axe, dom); focus moved); 0 unexplained.");
  });

  it("since 1.59.0 holds #505 to the focus its code moved and its line missed: the forecast fails only for want of claims", () => {
    const e = explainGap(now, [before]);
    expect(e.contributed.rows).toMatchObject([{ prs: [{ pr: 505 }], pinned: true }]);
    const why = gateWhy({ verdict: "fail", reasons: [], report: now.report, stream: "main-preview" }, e)!;
    expect(why).toBe("FAIL only because 6 differences are not claimed yet, and each is traced to the PR that made it (#505: 4 declared, #505: 2 by its code): nothing is owed on main, and release-please.yml writes these claims onto the release pull request.");
  });

  it("says the forecast fails on what no PR can be held to: two PRs whose files match alike stay one group", () => {
    const twin = pr(506, a11y.files);
    const e = explainGap(run(17, report(today), changes(pr(505, a11y.files), twin)), [before]);
    expect(e.contributed.rows).toMatchObject([{ prs: [{ pr: 505 }, { pr: 506 }], hunks: 6 }]);
    expect(e.contributed.rows[0]!.pinned).toBeUndefined();
    const why = gateWhy({ verdict: "fail", reasons: [], report: now.report, stream: "main-preview" }, e)!;
    expect(why).toMatch(/^FAIL because 6 differences have no claim and no fix/);
  });

  it("says a forecast whose every difference is declared fails only for want of the claims the release will carry", () => {
    const declaredAll = pr(505, a11y.files, BODY_505.replace("(axe, dom)", "(dom, focus)"));
    const e = explainGap(run(17, report(today), changes(nightly, declaredAll)), [before]);
    expect(e.contributed.hunks).toBe(0);
    expect(gateWhy({ verdict: "fail", reasons: [], report: now.report, stream: "main-preview" }, e)).toMatch(/^FAIL only because 6 differences are not claimed yet, and each is declared in its PR's CHANGELOG line \(#505: 6\): nothing is owed on main/);
  });

  it("drafts the declared cause with the PR's CHANGELOG line as its reason and no Rule to name", () => {
    const causes = foldCauses(today).causes;
    const a = attribute(causes, changes(nightly, a11y), { id: "d16", candidate: "sha-c867ee8", keys: new Set(), changes: changes() });
    expect(a.declared).toBe(1);
    const domCause = a.causes.find((c) => c.key.startsWith("dom"))!;
    expect(domCause.declaredBy).toMatchObject({ pr: 505 });
    expect(a.causes.find((c) => c.key.startsWith("focus"))!.declaredBy).toBeUndefined();
    const drafts = draftClaims(causes, today, {}, { [domCause.cause]: { pr: "#505", entry: domCause.declaredBy!.declares!.entry } });
    const yaml = draftsYaml(drafts);
    expect(yaml).toMatch(/Declared by #505 in its CHANGELOG line: ready to paste when the release is cut\./);
    expect(yaml).toMatch(/reason: "CHANGELOG: Screen readers announce .* \(#505\)"/);
    expect(yaml.match(/rule: "\?\?\?\?"/g)).toHaveLength(1);
  });

  it("never declares by path: a PR that touched the packages before tonight says nothing about a cause that is not new", () => {
    const causes = foldCauses(today).causes;
    const a = attribute(causes, changes(a11y));
    expect(a.declared).toBe(0);
  });
});

describe("a forecast judged again on the same build (since 1.41.1)", () => {
  // 17 Oct 2026: the 09:04 rerun of sha-83d4ccf beside its own 07:12 forecast read "#505 contributed 12; 6 unexplained".
  const first = run(16, report([], "sha-c867ee8"), changes(nightly));
  const stale = pr(505, a11y.files);
  const earlier = { ...run(17, report([dom("catalogue:home"), focus("catalogue:home")]), changes(nightly, stale)), id: "d17a" };
  const rerun = { ...run(17, report(today), changes(nightly, a11y)), id: "d17b", ranAt: "2026-10-17T09:04:00Z" };

  it("walks back past the earlier forecast of the same build, and reads each PR's declaration from the newest range", () => {
    const e = explainGap(rerun, [first, earlier]);
    expect(e.unexplained.hunks).toBe(0);
    expect(e.declared).toMatchObject({ hunks: 4, rows: [{ pr: { pr: 505 } }] });
    expect(e.contributed.rows).toMatchObject([{ prs: [{ pr: 505 }], hunks: 2 }]);
  });
});

describe("the forecast's causes on a rerun (since 1.41.1)", () => {
  it("are attributed against the last forecast of another build, so the PRs merged before the build are still the leads", async () => {
    const { mkdtempSync, mkdirSync, writeFileSync } = await import("node:fs");
    const { tmpdir } = await import("node:os");
    const { join } = await import("node:path");
    const { attributionLead } = await import("../src/ci/report-archive.ts");
    const root = mkdtempSync(join(tmpdir(), "declared-"));
    const keep = (id: string, ranAt: string, candidate: string, unclaimed: Hunk[], c: Changes) => {
      mkdirSync(join(root, id));
      const r = { ...report(unclaimed), mode: "release", ranAt, sides: { a: { reader: "quay.io/t/reader:17.0.0" }, b: { reader: `quay.io/t/reader:${candidate}` } } };
      writeFileSync(join(root, id, "report.json"), JSON.stringify(r));
      writeFileSync(join(root, id, "changes.json"), JSON.stringify(c));
      return { id, mode: "release", ranAt, sides: r.sides };
    };
    const index = { runs: [keep("d16", "2026-10-16T07:11:00Z", "sha-c867ee8", [], changes(nightly)), keep("d17a", "2026-10-17T07:12:00Z", "sha-83d4ccf", today, changes(nightly, a11y))] };
    const now = { ...report(today), mode: "release", ranAt: "2026-10-17T09:04:00Z" } as unknown as RunReport;
    const a = attributionLead(now, changes(nightly, a11y), { delta: { baseline: "17.0.0", against: { id: "d17a", ranAt: "2026-10-17T07:12:00Z", candidate: "sha-83d4ccf" } } } as never, root, index as never, "d17b")!;
    expect(a.against).toEqual({ id: "d16", candidate: "sha-c867ee8" });
    expect(a.declared).toBe(1);
  });
});

describe("PASS, explained (since 1.42.0)", () => {
  const before = run(16, report([], "sha-c867ee8"), changes());
  const fixed = pr(505, a11y.files, BODY_505.replace("(axe, dom)", "(dom, focus)"));
  const failing = (r: RunReport) => ({ ...r, verdict: "fail", reasons: [`${r.compare.unclaimed.length} unclaimed diff(s)`] }) as RunReport;

  it("passes a forecast whose every unclaimed difference its PR declared, and says why", async () => {
    const { declaredPass } = await import("../src/changes/explain.ts");
    const now = { ...run(17, failing(report(today)), changes(nightly, fixed)) };
    expect(declaredPass(now.report, explainGap(now, [before]))).toBe(
      "PASS, explained: all 6 differences no claim covers yet are declared in the CHANGELOG line of the PR that made them (#505: 6). Nothing is owed on main: release-please.yml writes these claims onto the release pull request."
    );
  });

  it.each(["PASS", "FAIL"])("since 1.69.1 the A3 says PASS, explained beside its Gate when the kept confidence says %s", (gate) => {
    const kept = (r: LedgerRun): KeptRun =>
      ({ ...r, stream: "main-preview", dir: r.id, harnessVersion: "1.69.0", verdict: r.report!.verdict ?? "pass", reasons: r.report!.reasons ?? [], sides: r.report!.sides, confidence: { gate, rcs: null, band: null, glance: [], dimensions: [], run: { reports: {} } } }) as unknown as KeptRun;
    const now = run(17, failing(report(today)), changes(...[nightly, a11y].map((p) => ({ ...p, deductions: [] }))));
    const { score } = buildA3({ now: new Date("2026-10-17T08:00:00Z"), harness: "1.69.1", runs: [kept(before), kept(now)], kaizen: [] });
    expect(score).toMatchObject({ gate: "PASS", why: expect.stringMatching(/^PASS, explained: all 6 differences .* traced to the PR that made them/) });
  });

  it("since 1.59.0 passes what the PR's code pins on it too, with the hint it missed as a warning", async () => {
    const { declaredPass } = await import("../src/changes/explain.ts");
    const partly = run(17, failing(report(today)), changes(nightly, a11y));
    expect(declaredPass(partly.report, explainGap(partly, [before]))).toBe(
      "PASS, explained: all 6 differences no claim covers yet are traced to the PR that made them, declared in its CHANGELOG line (#505: 4) or traced by its code (#505: 2). Nothing is owed on main: release-please.yml writes these claims onto the release pull request. Warning: 1 PR's hint leaves out what its code moved (#505 says (axe, dom); its code also moved focus (2)); fix the title so the release's changelog says so."
    );
  });

  it("keeps the FAIL when a difference has no PR to pin it on, on a release candidate, or for any other reason", async () => {
    const { declaredPass } = await import("../src/changes/explain.ts");
    const group = run(17, failing(report(today)), changes(pr(505, a11y.files), pr(506, a11y.files)));
    expect(declaredPass(group.report, explainGap(group, [before]))).toBeUndefined();
    const rc = run(17, failing(report(today, "17.1.0-rc.1")), changes(nightly, fixed));
    expect(declaredPass(rc.report, explainGap(rc, [before]))).toBeUndefined();
    const other = run(17, { ...failing(report(today)), reasons: ["6 unclaimed diff(s)", "migration rehearsal failed"] } as RunReport, changes(nightly, fixed));
    expect(declaredPass(other.report, explainGap(other, [before]))).toBeUndefined();
  });

  // 9 Nov 2026: every forecast beside 17.1.0 failed on the 17.1.0 claims still in release/claims.yaml, which matched
  // nothing because production now ships them, while every unclaimed difference was pinned on the PR that made it.
  describe("since 1.62.0, claims production already ships", () => {
    const shippedClaim = { artefact: "network", scope: "POST /api/live/activity", reason: "Rule 0330: the reader posts each learning event to its server (#481)" };
    const unnamed = { artefact: "network", scope: "* /api/whiteboard*", reason: "Rule 0068: whiteboard edits are saved through the server" };
    const named = { artefact: "sbom", scope: "*/node", reason: "Rule 0667: node pinned by digest (PR #541)" };
    const never = { artefact: "dom", scope: "reader:home", reason: "Rule 0999: a change that never happened" };
    const hit = (artefact: Hunk["artefact"], scope: string): Hunk => ({ id: `${artefact}:${scope}`, artefact, scope, severity: "fail", summary: `${scope}: differs` });
    // Beside 17.0.0 the harness saw the first two claims match: the change was made, and 17.1.0 carried it.
    const old: LedgerRun = {
      id: "n3",
      ranAt: "2026-11-03T07:12:00Z",
      report: { sides: { a: { reader: "quay.io/t/reader:17.0.0" }, b: { reader: "quay.io/t/reader:sha-b146cca" } }, compare: { unclaimed: [], hunks: [], matches: [{ hunk: hit("network", "POST /api/live/activity"), claim: shippedClaim }, { hunk: hit("network", "PUT /api/whiteboard/1"), claim: unnamed }] } } as unknown as RunReport,
      changes: changes()
    };
    const at171 = (unclaimed: Hunk[], stale: object[], prs: PrRisk[]): LedgerRun => {
      const r = { sides: { a: { reader: "quay.io/t/reader:17.1.0" }, b: { reader: "quay.io/t/reader:sha-41243b2" } }, verdict: "fail", reasons: [...(unclaimed.length ? [`${unclaimed.length} unclaimed diff(s)`] : []), `${stale.length} claim(s) matched nothing and should be removed from the changelog`], compare: { unclaimed, hunks: unclaimed, matches: unclaimed.map((hunk) => ({ hunk })), staleClaims: stale } } as unknown as RunReport;
      return { id: "n9", ranAt: "2026-11-09T13:57:57Z", report: r, changes: changes(...prs) };
    };
    const quiet = run(8, { ...report([], "sha-2ec6307"), sides: { a: { reader: "quay.io/t/reader:17.1.0" }, b: { reader: "quay.io/t/reader:sha-2ec6307" } } } as RunReport, changes());

    it("tells a claim seen matching beside an earlier production, or naming only PRs before the range, from one nobody saw ship", async () => {
      const { shippedClaims } = await import("../src/changes/explain.ts");
      const now = at171([], [shippedClaim, unnamed, named, never], [pr(589, ["apps/reader/src/app.css"])]);
      expect(shippedClaims(now, [old, quiet])).toMatchObject([
        { artefact: "network", scope: "POST /api/live/activity", how: "seen", beside: "17.0.0" },
        { artefact: "network", scope: "* /api/whiteboard*", how: "seen", beside: "17.0.0" },
        { artefact: "sbom", scope: "*/node", how: "named", prs: [541] }
      ]);
      // A PR in the run's own range is not shipped: its claim is about main, not production.
      expect(shippedClaims(at171([], [named], [pr(541, ["apps/reader/Dockerfile"])]), [old])).toEqual([]);
    });

    it("passes a forecast whose differences are all pinned and whose stale claims all shipped, asking for them to be archived", async () => {
      const { declaredPass } = await import("../src/changes/explain.ts");
      const now = at171(today, [shippedClaim, unnamed, named], [nightly, fixed]);
      expect(declaredPass(now.report, explainGap(now, [old, before]))).toBe(
        "PASS, explained: all 6 differences no claim covers yet are declared in the CHANGELOG line of the PR that made them (#505: 6). Nothing is owed on main: release-please.yml writes these claims onto the release pull request. 3 claims (2 seen matching beside 17.0.0; 1 naming only PRs merged before it (#541)) matched nothing because 17.1.0 already ships what they claim: archive them from release/claims.yaml."
      );
      const tidy = at171([], [shippedClaim], []);
      expect(declaredPass(tidy.report, explainGap(tidy, [old]))).toBe(
        "PASS, explained: every difference is claimed. 1 claim (1 seen matching beside 17.0.0) matched nothing because 17.1.0 already ships what it claims: archive it from release/claims.yaml."
      );
    });

    it("keeps the FAIL for a stale claim nobody saw ship, and says that is why", async () => {
      const { declaredPass } = await import("../src/changes/explain.ts");
      const now = at171(today, [shippedClaim, never], [nightly, fixed]);
      const e = explainGap(now, [old, before]);
      expect(declaredPass(now.report, e)).toBeUndefined();
      const partly = at171(today, [never], [nightly, a11y]);
      expect(gateWhy({ verdict: "fail", reasons: [], report: partly.report, stream: "main-preview" }, explainGap(partly, [old, before]))).toMatch(/^FAIL because 1 claim matched nothing and no kept run saw it ship/);
    });
  });

  it("turns the kept score's Gate to PASS with the explanation as its note, and leaves a FAIL it cannot explain", async () => {
    const { mkdtempSync, mkdirSync, writeFileSync } = await import("node:fs");
    const { tmpdir } = await import("node:os");
    const { join } = await import("node:path");
    const { passExplained } = await import("../src/ci/report-archive.ts");
    const root = mkdtempSync(join(tmpdir(), "pass-"));
    mkdirSync(join(root, "d16"));
    writeFileSync(join(root, "d16", "report.json"), JSON.stringify({ ...before.report, ranAt: before.ranAt }));
    writeFileSync(join(root, "d16", "changes.json"), JSON.stringify(changes()));
    const index = { runs: [{ id: "d16", mode: "release", ranAt: before.ranAt, sides: before.report.sides }] } as never;
    const scored = (c: Changes) => ({ confidence: { gate: "FAIL", note: "No RCS" }, changes: c }) as never;
    const r = { ...failing(report(today)), ranAt: "2026-10-17T09:40:00Z" } as RunReport;
    expect(passExplained(scored(changes(nightly, fixed)), r, "d17", index, root).confidence).toMatchObject({ gate: "PASS", note: expect.stringMatching(/^PASS, explained/) });
    expect(passExplained(scored(changes(pr(505, a11y.files), pr(506, a11y.files))), r, "d17", index, root).confidence.gate).toBe("FAIL");
  });
});

describe("pinned by its code (since 1.59.0)", () => {
  // The time app's page reaches the reader's routes: no PR touched apps/time, so only the endpoint can say who.
  const visit = (path: string, method = "POST"): Hunk => ({ id: `network:time:${method}:${path}`, artefact: "network", scope: "time:course", severity: "fail", summary: `time:course: new request on b: ${method} ${path}` });
  // 28 Oct: #327 added the reader's data routes and named only (logs, sbom) in its title.
  const seam = { ...pr(327, ["apps/reader/src/routes/api/courses/visit/+server.ts", "apps/reader/src/routes/api/time/[course]/+server.ts", "apps/reader/src/routes/api/(data)/me/+server.ts"]), declares: { artefacts: ["logs", "sbom"], entry: "seam", source: "title" } } as unknown as PrRisk;
  const locks = pr(518, ["apps/reader/src/routes/api/locks/+server.ts"]);

  it("finds the PR whose files hold the endpoint a request reaches", async () => {
    const { byRoute } = await import("../src/changes/attribute.ts");
    expect(byRoute(visit("/api/courses/visit"), [seam, locks]).map((p) => p.pr)).toEqual([327]);
    expect(byRoute(visit("/api/time/harness-rules", "GET"), [seam, locks]).map((p) => p.pr)).toEqual([327]);
    expect(byRoute(visit("/api/me/", "PATCH"), [seam, locks]).map((p) => p.pr)).toEqual([327]);
    expect(byRoute(visit("/api/locks"), [seam, locks]).map((p) => p.pr)).toEqual([518]);
    expect(byRoute(visit("/api/nowhere"), [seam, locks])).toEqual([]);
    expect(byRoute({ ...visit("/api/locks"), artefact: "console" }, [seam, locks])).toEqual([]);
  });

  it("pins a request the history cannot place on the PR holding its endpoint, and warns that its hint missed network", () => {
    const hunks = [visit("/api/courses/visit"), visit("/api/locks")];
    const e = explainGap(run(28, report(hunks), changes(seam, locks)), []);
    expect(e.unexplained.hunks).toBe(0);
    expect(e.contributed.rows.every((r) => r.pinned)).toBe(true);
    expect(e.contributed.rows.map((r) => r.prs[0]!.pr).sort()).toEqual([327, 518]);
    // #518 has no hint at all; #327's says what it does name.
    expect(hintMismatches(e).map(mismatchWords)).toEqual(expect.arrayContaining([expect.stringMatching(/^#327 says \(logs, sbom\); its code also moved network \(1\)$/), expect.stringMatching(/^#518 has no hint; its code also moved network \(1\)$/)]));
  });

  it("leaves a request no endpoint answers with the group merged that night, pinned on none of them", () => {
    const e = explainGap(run(28, report([visit("/api/nowhere")]), changes(seam, locks)), []);
    expect(e.contributed.rows).toMatchObject([{ prs: [{ pr: 327 }, { pr: 518 }], hunks: 1 }]);
    expect(e.contributed.rows[0]!.pinned).toBeUndefined();
    expect(hintMismatches(e)).toEqual([]);
  });
});
