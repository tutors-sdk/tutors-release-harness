/**
 * Claims proposed (since 1.68.0): the next release's claims file as the forecast would have it, written beside each kept
 * Main to RC forecast so nobody writes claims by hand at the cut.
 *
 * Leigh, 15 Dec 2026: "How can we automate the claims into the release process?" At 18.0.0 the release run failed on 250
 * unclaimed differences because release/claims.yaml was still `claims: []` at the cut, although every night's forecast
 * had already traced each one to the PR that made it (src/changes/explain.ts). The claims were then written by hand
 * from the forecast's drafts (mono-repo #672).
 *
 * The proposal is main's release/claims.yaml as the forecast judged it, with:
 *
 * - **added**: one claim per cause whose every difference the ledger explains by a PR: declared in that PR's CHANGELOG
 *   line, or pinned on it by its code. The claim's scope is the cause's draft (src/claims/draft.ts), and its reason
 *   names the PR as `PR #n`, which the scorecard and traceability read. A declared cause keeps its CHANGELOG line as
 *   the reason. No Rule is guessed: the reason is the justification, as the claims schema allows.
 * - **removed**: the claims the ledger found production already ships (`shipped`, since 1.62.0).
 * - **needs a person**: every other cause, with why the ledger could not place it. It is never claimed by the
 *   proposal: a difference no PR explains is what the gate is for.
 *
 * Nothing that judges reads a proposal: it never changes a verdict, the Gate or an exit code. The monorepo decides what
 * to do with it (its own workflow, its own token: the harness writes to no other repository).
 */
import { createHash } from "node:crypto";
import { isMap, isSeq, parseDocument, YAMLSeq } from "yaml";
import type { AttributedPr } from "../changes/attribute.ts";
import { prWords, unexplainedWords, type Explanation } from "../changes/explain.ts";
import type { ClaimDraft } from "./draft.ts";

export const PROPOSED_YAML = "claims-proposed.yaml";
export const PROPOSED_JSON = "claims-proposed.json";
export const PROPOSED_MD = "claims-proposed.md";

export interface ProposedClaim {
  artefact: ClaimDraft["artefact"];
  scope: string;
  reason: string;
  /** `<artefact>: <kind>`, the cause it covers. */
  key: string;
  /** The cause's differences in this run. */
  covers: number;
  /** The PRs that made it, `#n` (or a short sha). */
  prs: string[];
  how: "declared" | "pinned";
}

export interface RemovedClaim {
  artefact: string;
  scope: string;
  label: string;
}

export interface NeedsPerson {
  key: string;
  artefact: string;
  covers: number;
  /** Why the ledger could not place it, in words. */
  why: string;
  /** The draft, to start from: its rule is "????". */
  scope: string;
}

export interface ClaimsProposal {
  schemaVersion: 1;
  ranAt: string;
  production: string;
  candidate: string;
  /** sha256 of the claims file the run judged: a reader can tell whether main's file has moved since. */
  claimsSha256: string;
  added: ProposedClaim[];
  removed: RemovedClaim[];
  needsPerson: NeedsPerson[];
  /** Whether claims-proposed.yaml differs from the file judged. */
  changed: boolean;
}

const prRef = (p: Pick<AttributedPr, "pr" | "sha">) => (p.pr !== null ? `#${p.pr}` : p.sha.slice(0, 7));
const prName = (p: Pick<AttributedPr, "pr" | "sha" | "title">) => `${p.pr !== null ? `PR #${p.pr}` : `commit ${p.sha.slice(0, 7)}`}${p.title ? ` (${p.title.replace(/\s+/g, " ").trim()})` : ""}`;

export const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");

interface Owner {
  pr: AttributedPr;
  hunks: number;
  how: "declared" | "pinned";
}

/** Each cause key, and the PRs the ledger explains its differences by: declared rows, and contributed rows one PR leads. */
function ownersOf(e: Explanation): Map<string, Owner[]> {
  const by = new Map<string, Owner[]>();
  const add = (key: string, o: Owner) => by.set(key, [...(by.get(key) ?? []), o]);
  for (const r of e.declared?.rows ?? []) for (const c of r.causes) add(c.key, { pr: r.pr, hunks: c.hunks, how: "declared" });
  for (const r of e.contributed.rows) if (r.pinned && r.prs[0]) for (const c of r.causes) add(c.key, { pr: r.prs[0], hunks: c.hunks, how: "pinned" });
  return by;
}

/** Why a cause no PR fully explains needs a person: the ledger rows that hold its differences, in words. */
function whyUnplaced(key: string, e: Explanation, owned: number, covers: number): string {
  const words: string[] = [];
  for (const r of e.unexplained.rows) if (r.causes.some((c) => c.key === key)) words.push(unexplainedWords(r));
  for (const r of e.contributed.rows) if (!r.pinned && r.causes.some((c) => c.key === key)) words.push(`made by ${prWords(r.prs)}: the history could not narrow it to one PR`);
  if (owned) words.unshift(`${owned} of its ${covers} difference${covers === 1 ? "" : "s"} are explained by a PR, the rest are not`);
  return words.length ? [...new Set(words)].join("; ") : "the ledger has no row for it";
}

/** The claims a forecast proposes, from its drafts (one per cause) and its ledger. Pure. */
export function proposeClaims(drafts: ClaimDraft[], e: Explanation): Pick<ClaimsProposal, "added" | "removed" | "needsPerson"> {
  const owners = ownersOf(e);
  const added: ProposedClaim[] = [];
  const needsPerson: NeedsPerson[] = [];
  for (const d of drafts) {
    const own = owners.get(d.key) ?? [];
    const owned = own.reduce((n, o) => n + o.hunks, 0);
    // A scope that would also take another cause's differences could claim what nobody explained: a person decides.
    if (!own.length || owned < d.covers || d.alsoCovers) {
      const why = d.alsoCovers && own.length && owned >= d.covers ? `its narrowest scope would also cover ${d.alsoCovers} difference${d.alsoCovers === 1 ? "" : "s"} of another cause` : whyUnplaced(d.key, e, Math.min(owned, d.covers), d.covers);
      needsPerson.push({ key: d.key, artefact: d.artefact, covers: d.covers, why, scope: d.scope });
      continue;
    }
    const prs = [...new Map(own.map((o) => [prRef(o.pr), o.pr])).values()];
    const allDeclared = own.every((o) => o.how === "declared");
    const how: ProposedClaim["how"] = allDeclared ? "declared" : "pinned";
    const reason =
      allDeclared && prs.length === 1 && d.declaredBy
        ? d.reason
        : `${prs.map(prName).join(" and ")} made ${prs.length === 1 ? "it" : "them"}, ${allDeclared ? "declared in the CHANGELOG line" : "traced by the code"}: ${d.key}`;
    added.push({ artefact: d.artefact, scope: d.scope, reason, key: d.key, covers: d.covers, prs: prs.map(prRef), how });
  }
  const removed = (e.shipped ?? []).map((s) => ({ artefact: s.artefact, scope: s.scope, label: s.label }));
  return { added, removed, needsPerson };
}

/**
 * The claims file judged, with the proposal applied: shipped claims taken out, the added ones appended under a comment
 * that says what each covers. Every other line, comment and claim stays as it was; with nothing to change the text is
 * returned as it came.
 */
export function proposedClaimsYaml(text: string, p: Pick<ClaimsProposal, "added" | "removed">, judged: string): string {
  if (!p.added.length && !p.removed.length) return text;
  const doc = parseDocument(text);
  let seq = doc.get("claims", true);
  if (!isSeq(seq)) {
    seq = new YAMLSeq();
    doc.set("claims", seq);
  }
  const claims = seq as YAMLSeq;
  claims.flow = false;
  claims.items = claims.items.filter((it) => !(isMap(it) && p.removed.some((r) => it.get("artefact") === r.artefact && it.get("scope") === r.scope)));
  for (const a of p.added) {
    const node = doc.createNode({ artefact: a.artefact, scope: a.scope, reason: a.reason });
    node.commentBefore = ` Proposed by the release harness from Main to RC ${judged}: ${a.how === "declared" ? "declared by" : "traced to"} ${a.prs.join(", ")}, ${a.covers} difference${a.covers === 1 ? "" : "s"}.`;
    claims.items.push(node);
  }
  return doc.toString({ lineWidth: 0, defaultStringType: "QUOTE_DOUBLE", defaultKeyType: "PLAIN" });
}

/** The proposal in words, for the pull request a monorepo workflow opens with it. */
export function proposalMarkdown(p: ClaimsProposal, reportUrl?: string): string {
  const out = [`Claims for the next release, proposed by the release harness from Main to RC: \`${p.candidate}\` beside production \`${p.production}\` (${p.ranAt.slice(0, 16).replace("T", " ")} UTC).`, ""];
  if (reportUrl) out.push(`The forecast: ${reportUrl}`, "");
  out.push(`### Added (${p.added.length})`, "");
  if (!p.added.length) out.push("None.");
  for (const a of p.added) out.push(`- \`${a.artefact}\` \`${a.scope}\`: ${a.how === "declared" ? "declared by" : "traced to the code of"} ${a.prs.join(", ")} (${a.covers} difference${a.covers === 1 ? "" : "s"})`);
  out.push("", `### Removed: production already ships them (${p.removed.length})`, "");
  if (!p.removed.length) out.push("None.");
  for (const r of p.removed) out.push(`- ${r.label}`);
  out.push("", `### Needs a person (${p.needsPerson.length})`, "");
  if (!p.needsPerson.length) out.push("None: every difference of the forecast is claimed or traced to the PR that made it.");
  else out.push("No PR explains these, so they are not claimed here. Each needs a claim naming its Rule, or a fix:", "");
  for (const n of p.needsPerson) out.push(`- \`${n.key}\` (${n.covers} difference${n.covers === 1 ? "" : "s"}, scope \`${n.scope}\`): ${n.why}`);
  return `${out.join("\n")}\n`;
}
