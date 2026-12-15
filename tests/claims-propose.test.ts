import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { proposalMarkdown, proposeClaims, proposedClaimsYaml, sha256, type ClaimsProposal } from "../src/claims/propose.ts";
import { ClaimsFileSchema } from "../src/claims/schema.ts";
import type { ClaimDraft } from "../src/claims/draft.ts";
import type { AttributedPr } from "../src/changes/attribute.ts";
import type { Explanation } from "../src/changes/explain.ts";
import { keepReport, parseIndex } from "../src/ci/report-archive.ts";
import { reportsCommand } from "../src/local/cli.ts";
import { scoredRun } from "./support/scored-run.ts";

const pr = (n: number, title = `PR ${n}`): AttributedPr => ({ pr: n, sha: `${n}`.padStart(40, "a"), title, files: 2, direct: 2 });

const draft = (key: string, o: Partial<ClaimDraft> = {}): ClaimDraft => ({ cause: key.slice(0, 8), key, artefact: key.split(":")[0] as ClaimDraft["artefact"], scope: "reader:lab", reason: `${key}: 2 differences`, covers: 2, alsoCovers: 0, ...o });

const ledger = (o: Partial<Explanation> = {}): Explanation => ({
  total: 0,
  claimed: { hunks: 0, rows: [] },
  contributed: { hunks: 0, rows: [] },
  declared: { hunks: 0, rows: [] },
  unexplained: { hunks: 0, rows: [] },
  history: { runs: 0, first: null, last: null },
  ...o
});

describe("claims proposed from a forecast (since 1.68.0)", () => {
  it("claims a cause pinned on one PR by its code, naming it as PR #n so the scorecard and traceability read it", () => {
    const e = ledger({ contributed: { hunks: 2, rows: [{ prs: [pr(654, "feat(reader): richer code blocks")], hunks: 2, causes: [{ key: "dom: text changed", hunks: 2 }], firstSeen: [], pinned: true }] } });
    const p = proposeClaims([draft("dom: text changed")], e);
    expect(p.needsPerson).toEqual([]);
    expect(p.added).toEqual([{ artefact: "dom", scope: "reader:lab", key: "dom: text changed", covers: 2, prs: ["#654"], how: "pinned", reason: "PR #654 (feat(reader): richer code blocks) made it, traced by the code: dom: text changed" }]);
  });

  it("keeps a declared cause's CHANGELOG line as its reason", () => {
    const e = ledger({ declared: { hunks: 2, rows: [{ pr: pr(505), hunks: 2, causes: [{ key: "focus: order", hunks: 2 }], firstSeen: [] }] } });
    const d = draft("focus: order", { reason: "CHANGELOG: Preferences renamed (#505)", declaredBy: { pr: "#505", entry: "Preferences renamed" } });
    expect(proposeClaims([d], e).added[0]).toMatchObject({ reason: "CHANGELOG: Preferences renamed (#505)", how: "declared", prs: ["#505"] });
  });

  it("never claims what no PR explains: it needs a person, with the ledger's reason", () => {
    const e = ledger({
      unexplained: { hunks: 3, rows: [{ why: "no-merge", hunks: 3, causes: [{ key: "sbom: version", hunks: 3 }] }] },
      contributed: { hunks: 2, rows: [{ prs: [pr(1), pr(2)], hunks: 2, causes: [{ key: "logs: field", hunks: 2 }], firstSeen: [] }] }
    });
    const p = proposeClaims([draft("sbom: version", { covers: 3 }), draft("logs: field")], e);
    expect(p.added).toEqual([]);
    expect(p.needsPerson.map((n) => [n.key, n.why])).toEqual([
      ["sbom: version", expect.stringContaining("no PR merged between them")],
      ["logs: field", "made by one of #1, #2: the history could not narrow it to one PR"]
    ]);
  });

  it("needs a person when a PR explains only part of a cause, or its scope would also take another cause", () => {
    const e = ledger({ contributed: { hunks: 1, rows: [{ prs: [pr(7)], hunks: 1, causes: [{ key: "dom: moved", hunks: 1 }, { key: "axe: rule", hunks: 2 }], firstSeen: [], pinned: true }] } });
    const p = proposeClaims([draft("dom: moved"), draft("axe: rule", { alsoCovers: 4 })], e);
    expect(p.added).toEqual([]);
    expect(p.needsPerson[0]!.why).toMatch(/^1 of its 2 differences are explained by a PR/);
    expect(p.needsPerson[1]!.why).toBe("its narrowest scope would also cover 4 differences of another cause");
  });

  it("takes out the claims production already ships", () => {
    const e = ledger({ shipped: [{ label: "Rule 0068", artefact: "network", scope: "GET /api/me", how: "named", detail: ["#481"] } as never] });
    expect(proposeClaims([], e).removed).toEqual([{ artefact: "network", scope: "GET /api/me", label: "Rule 0068" }]);
  });

  const MAIN = "# What this release meant to change.\n#\n# A comment the file keeps.\nclaims: []\n";
  const added = [{ artefact: "dom" as const, scope: "reader:{lab,topic}", reason: "PR #654 (t) made it, traced by the code: dom: x", key: "dom: x", covers: 3, prs: ["#654"], how: "pinned" as const }];

  it("writes main's claims file with the claims appended under a comment, every other line kept, and valid for the schema", () => {
    const out = proposedClaimsYaml(MAIN, { added, removed: [] }, "sha-abc1234 (2026-12-15)");
    expect(out).toBe(
      "# What this release meant to change.\n#\n# A comment the file keeps.\nclaims:\n" +
        "  # Proposed by the release harness from Main to RC sha-abc1234 (2026-12-15): traced to #654, 3 differences.\n" +
        '  - artefact: "dom"\n    scope: "reader:{lab,topic}"\n    reason: "PR #654 (t) made it, traced by the code: dom: x"\n'
    );
    expect(ClaimsFileSchema.safeParse(parse(out)).success).toBe(true);
  });

  it("removes a shipped claim and leaves the rest as written; nothing to change returns the text as it came", () => {
    const text = 'claims:\n  # kept\n  - artefact: dom\n    scope: "reader:x"\n    rule: "0031"\n  - artefact: network\n    scope: GET /api/me\n    reason: "Rule 0068: me"\n';
    expect(proposedClaimsYaml(text, { added: [], removed: [{ artefact: "network", scope: "GET /api/me", label: "Rule 0068" }] }, "x")).toBe('claims:\n  # kept\n  - artefact: dom\n    scope: "reader:x"\n    rule: "0031"\n');
    expect(proposedClaimsYaml(text, { added: [], removed: [] }, "x")).toBe(text);
  });

  it("says in words what it added, removed and could not place, for the pull request", () => {
    const p: ClaimsProposal = { schemaVersion: 1, ranAt: "2026-12-15T03:40:00.000Z", production: "18.0.0", candidate: "sha-378ff0d", claimsSha256: sha256(MAIN), added, removed: [], needsPerson: [{ key: "sbom: version", artefact: "sbom", covers: 3, why: "no merge", scope: "*/node" }], changed: true };
    const md = proposalMarkdown(p, "https://example.test/r");
    expect(md).toContain("`sha-378ff0d` beside production `18.0.0` (2026-12-15 03:40 UTC)");
    expect(md).toContain("- `dom` `reader:{lab,topic}`: traced to the code of #654 (3 differences)");
    expect(md).toContain("### Needs a person (1)");
    expect(md).toContain("- `sbom: version` (3 differences, scope `*/node`): no merge");
  });
});

describe("harness reports keep --claims (since 1.68.0)", () => {
  const ranAt = "2026-09-28T05:00:00.000Z";
  const id = "2026-09-28T05-00-00Z-release";

  it("keeps the claims a forecast proposes beside it and counts them in the index", async () => {
    const root = mkdtempSync(join(tmpdir(), "propose-"));
    const dir = await scoredRun(root, { ranAt, unclaimed: 2 });
    const claims = join(root, "claims.yaml");
    writeFileSync(claims, "claims: []\n");
    const store = join(root, "store");
    const lines: string[] = [];
    expect(reportsCommand("keep", { dir, store, claims }, (m) => lines.push(m))).toBe(0);
    const target = join(store, "reports", id);
    expect(readdirSync(target)).toEqual(expect.arrayContaining(["claims-proposed.yaml", "claims-proposed.json", "claims-proposed.md"]));
    const p = JSON.parse(readFileSync(join(target, "claims-proposed.json"), "utf8")) as ClaimsProposal;
    expect(p).toMatchObject({ schemaVersion: 1, ranAt, production: "1.0.4", candidate: "sha-3f1c2a9", claimsSha256: sha256("claims: []\n") });
    // one cause (screenshot /topic): claimed, or left for a person, never both
    expect(p.added.length + p.needsPerson.length).toBe(1);
    expect(p.changed).toBe(p.added.length > 0);
    expect(ClaimsFileSchema.safeParse(parse(readFileSync(join(target, "claims-proposed.yaml"), "utf8"))).success).toBe(true);
    const entry = parseIndex(readFileSync(join(store, "reports", "index.json"), "utf8")).runs[0]!;
    expect(entry.proposal).toEqual({ added: p.added.length, removed: 0, needsPerson: p.needsPerson.length, changed: p.changed });
    expect(entry.files).toEqual(expect.arrayContaining([`${id}/claims-proposed.yaml`, `${id}/claims-proposed.json`, `${id}/claims-proposed.md`]));
    expect(lines.join("\n")).toMatch(/claims proposed: \d added, 0 removed, \d cause\(s\) need a person/);
  }, 60_000);

  it("proposes nothing for a release candidate, or without --claims", async () => {
    const root = mkdtempSync(join(tmpdir(), "propose-"));
    const claims = join(root, "claims.yaml");
    writeFileSync(claims, "claims: []\n");
    const rc = await scoredRun(root, { ranAt, unclaimed: 1, candidate: "1.1.0-rc.1" });
    expect(keepReport({ dir: rc, store: join(root, "a"), claims }).entry.proposal).toBeUndefined();
    const forecast = await scoredRun(join(root, "f"), { ranAt, unclaimed: 1 });
    const { entry } = keepReport({ dir: forecast, store: join(root, "b") });
    expect(entry.proposal).toBeUndefined();
    expect(entry.files.some((f) => f.includes("claims-proposed"))).toBe(false);
  }, 60_000);
});
