## Release gate: sha-378ff0d beside 18.0.0

**Gate: FAIL**

#### New since the last forecast

**17 new, 25 gone** in the unclaimed set since the forecast of 2026-12-14T11:24:35.642Z (`sha-7d5732a`), beside the same baseline `18.0.0`. By artefact: dom +1 −0 · network +12 −0 · sbom +4 −4 · screenshot +0 −21.

| artefact | scope | what |
| --- | --- | --- |
| dom | reader-auth:rule-0585-preferences-after-reload | reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −7 lines at line 83) |
| network | GET /_app/immutable/chunks/{{hash}}.js | catalogue:home: GET /_app/immutable/chunks/{{hash}}.js requested 9× on a, 10× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reference:course: GET /_app/immutable/chunks/{{hash}}.js requested 49× on a, 51× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reference:note: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 47× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0588-lecturer-locked: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 79× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0588-student-hidden: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 79× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0588-student-locked-card: GET /_app/immutable/chunks/{{hash}}.js requested 47× on a, 49× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0584-talk-slide-2: GET /_app/immutable/chunks/{{hash}}.js requested 81× on a, 83× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0585-course-dark: GET /_app/immutable/chunks/{{hash}}.js requested 124× on a, 128× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0586-turned-away: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 79× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0586-turned-away-again: GET /_app/immutable/chunks/{{hash}}.js requested 47× on a, 49× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0587-calendar-assessments: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 79× on b |
| network | GET /_app/immutable/chunks/{{hash}}.js | reader-auth:rule-0592-stroke-saved: GET /_app/immutable/chunks/{{hash}}.js requested 78× on a, 80× on b |
| sbom | reader/node | reader: package bumped: node 26.13.1 → 26.14.0 |
| sbom | catalogue/node | catalogue: package bumped: node 26.13.1 → 26.14.0 |

and 2 more new: each is in the report's unclaimed differences below.

Gone since then: screenshot `reader:course`: reader:course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `reader:topic`: reader:topic: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `reader:lab-step`: reader:lab-step: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `reader:lab-step-2`: reader:lab-step-2: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `catalogue:home`: catalogue:home: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `live:home`: live:home: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `reader-auth:course`: reader-auth:course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `reader-auth:topic`: reader-auth:topic: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `reference:lab`: reference:lab: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); screenshot `reader-auth:rule-0588-lecturer-locked`: reader-auth:rule-0588-lecturer-locked: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); and 15 more.

#### Causes and the PRs behind them

5 causes, 5 with a PR named, 1 declared in that PR's CHANGELOG line (claimed from it when the release is cut, nothing owed on main). Merged since the forecast of `sha-7d5732a`: [#671](https://github.com/tutors-sdk/tutors-mono-repo/pull/671), [#652](https://github.com/tutors-sdk/tutors-mono-repo/pull/652), [#644](https://github.com/tutors-sdk/tutors-mono-repo/pull/644), [#633](https://github.com/tutors-sdk/tutors-mono-repo/pull/633), [#632](https://github.com/tutors-sdk/tutors-mono-repo/pull/632), [#651](https://github.com/tutors-sdk/tutors-mono-repo/pull/651), [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654), [#658](https://github.com/tutors-sdk/tutors-mono-repo/pull/658), [#665](https://github.com/tutors-sdk/tutors-mono-repo/pull/665), [#672](https://github.com/tutors-sdk/tutors-mono-repo/pull/672). 2 causes are new since then, and only these PRs can have made them. The others are matched by path: the PRs whose files touch what the cause is about, ranked by the direct ones (the app's own source for a page, a Dockerfile for an image) before the indirect (the shared packages, a manifest). A lead to ask, never a verdict.

| cause | differences | PRs |
| --- | --- | --- |
| **new** network: GET {{asset}} requested #× on a, #× on b | 12 | [#671](https://github.com/tutors-sdk/tutors-mono-repo/pull/671) (2 files), [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) (20 files, 0 direct), [#632](https://github.com/tutors-sdk/tutors-mono-repo/pull/632) (6 files, 0 direct) and 3 more; not declared: #671's CHANGELOG line says (sbom, image-manifest); #654's CHANGELOG line says (dom, sbom); #651's CHANGELOG line says (dom) |
| **new** dom: semantic DOM differs (+# −# lines at line #) | 1 | [#671](https://github.com/tutors-sdk/tutors-mono-repo/pull/671) (1 file), [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) (20 files, 0 direct), [#632](https://github.com/tutors-sdk/tutors-mono-repo/pull/632) (6 files, 0 direct) and 3 more; declared by #654 (dom, sbom) |
| network: GET /actor response schema changed: c#e#bb#a#ca#c#f# → #cad#e#f# | 10 | [#671](https://github.com/tutors-sdk/tutors-mono-repo/pull/671) (2 files), [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) (20 files, 0 direct), [#632](https://github.com/tutors-sdk/tutors-mono-repo/pull/632) (6 files, 0 direct) and 3 more |
| sbom: package bumped | 4 | [#671](https://github.com/tutors-sdk/tutors-mono-repo/pull/671) (6 files, 4 direct), [#652](https://github.com/tutors-sdk/tutors-mono-repo/pull/652) (2 files, 1 direct), [#658](https://github.com/tutors-sdk/tutors-mono-repo/pull/658) (5 files, 0 direct) and 2 more |
| screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) | 1 | [#671](https://github.com/tutors-sdk/tutors-mono-repo/pull/671) (1 file), [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) (20 files, 0 direct), [#632](https://github.com/tutors-sdk/tutors-mono-repo/pull/632) (6 files, 0 direct) and 3 more |

**No RCS: Gate FAIL. The Gate wins: no number talks a FAIL back on. The dimensions are shown for the 5 Whys, not for a decision.**

#### Claims owed (4, and 1 declared)

1 of the 5 drafts is declared in a PR's CHANGELOG line (#654) and carries that line as the reason: nothing is owed on main, and the release author pastes it when the release is cut. 4 are owed. One draft claim per cause, its scope narrowed and checked against this forecast's unclaimed differences: together they cover all 28, and none takes another cause's. Paste them under `claims:` in `release/claims.yaml` and name the Rule that intends each (`rule: "????"` is refused until you do), or drop `rule` and give the CHANGELOG entry as the reason, or fix the difference and drop its draft. On a forecast this takes the glance's place; the glance stays for release candidates.

```yaml
  # network: GET {{asset}} requested #× on a, #× on b: covers its 12 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /_app/immutable/chunks/\\{\\{hash\\}\\}.js"
    rule: "????"
    reason: "GET {{asset}} requested #× on a, #× on b: 12 differences (reader, catalogue; 12 pages; 1 name); likely #671, #654, #632"
  # network: GET /actor response schema changed: c#e#bb#a#ca#c#f# → #cad#e#f#: covers its 10 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /actor"
    rule: "????"
    reason: "GET /actor response schema changed: c#e#bb#a#ca#c#f# → #cad#e#f#: 10 differences (reader, live; 10 pages); likely #671, #654, #632"
  # sbom: package bumped: covers its 4 differences. Name the Rule that intends it, or fix it.
  - artefact: "sbom"
    scope: "*/node"
    rule: "????"
    reason: "package bumped: 4 differences (reader, catalogue, live, time; 1 package); likely #671, #652, #658"
  # dom: semantic DOM differs (+# −# lines at line #): covers its 1 difference. Declared by #654 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "dom"
    scope: "reader-auth:rule-0585-preferences-after-reload"
    reason: "CHANGELOG: feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (#654)"
  # screenshot: #% of pixels differ in #×# at (#, #) (threshold #%): covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "screenshot"
    scope: "reader-auth:rule-0584-notebook-cell-2"
    rule: "????"
    reason: "#% of pixels differ in #×# at (#, #) (threshold #%): 1 difference (reader; 1 page); likely #671, #654, #632"
```

7 of 8 dimensions measured (weight 95 of 100, renormalised); the rest are not measured and not counted.

| dimension | weight | score | floor | where it lost points |
| --- | --- | --- | --- | --- |
| Claim coverage | 20 | **0** |  | −20 unclaimed: dom /course/harness-rules: reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −7 lines at line 83); −20 unclaimed: screenshot /notebook/harness-rules/unit-1/topic-01/notebook-01: reader-auth:rule-0584-notebook-cell-2: 3.92% of pixels differ in 946×150 at (291, 304) (threshold 0.10%); −20 unclaimed: network /: catalogue:home: GET /_app/immutable/chunks/{{hash}}.js requested 9× on a, 10× on b; −20 unclaimed: network /course/reference-course: reference:course: GET /_app/immutable/chunks/{{hash}}.js requested 49× on a, 51× on b; −20 unclaimed: network /note/reference-course/topic-07-reference/note-1: reference:note: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 47× on b (and 23 more like it, not counted again: report.html#differences) |
| Noise health | 15 | **80** |  | −5 mask realtime-rest-fallback-warning fired nothing in this run (a mask that never fires is a mask to delete); −5 mask course-media-http2-reset fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-encoding fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-transfer fired nothing in this run (a mask that never fires is a mask to delete) |
| Statistical margin | 10 | **100** |  | — |
| Rehearsals | 10 | **100** |  | — |
| Test signal | 15 | **0** | **breached** | −30 mutation score 76.03% on @tutors/course, below 80%; −30 mutation score 72.73% on @tutors/i18n, below 80%; −30 mutation score 44.44% on @tutors/themes, below 80%; −30 mutation score 72.5% on @tutors/tutors-cli, below 80%; −30 mutation score 56.09% on @tutors/ui-navigators, below 80%; −30 mutation score 27.85% on @tutors/ui-primitives, below 80% |
| Requirements traceability | 10 | **60** | **breached** | floor 6 orphan changes between the tags (a changelog entry with no diff, or a diff with no entry); each costs change risk its points; −20 changelog entry "#651 fix(reader): keep notebook pictures when the code style changes (dom)" has no EARS file; −10 changelog entry "#651 fix(reader): keep notebook pictures when the code style changes (dom)" has no claim; −10 changelog entry "#654 feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)" has no claim |
| Change risk | 15 | **31** |  | −10 PR #671 changed Infrastructure, Reader, Live, Catalogue, Time, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it; −10 PR #632 changed Shared Packages, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it; −3 PR #651 touches hotspot packages/svelte/course/src/course/services/course.svelte.ts (4 of the last 6 releases); −10 PR #651 changed Reader, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it; −3 PR #654 touches 8 hotspots packages/svelte/utils/i18n/src/messages/fr.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/es.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/de.ts (5 of the last 6 releases) and 5 more; −10 PR #654 changed Reader, Shared Packages, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it; −10 PR #658 changed Reader, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it; −3 PR #665 touches hotspot packages/jsr/gen/src/utils/file-utils.ts (3 of the last 6 releases); −10 PR #665 changed Shared Packages, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it |
| Post-deploy history | 5 | not measured |  | needs the last release's post-deploy record: pass --post-deploy <its run dir or report.json> |

_Visual management: never an input to the gate or the exit code. Every deduction names its evidence in confidence.json._

#### Change risk per PR

**Change risk 31 (100 − 69), v18.0.0..378ff0d7f9e36813f0f859a9d7475cef960b1cbe: 6 of 10 PRs carry a finding.**

| PR | title | churn | files | hotspots | tests ÷ production | reviewed | first contribution | points | where the points went |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [#651](https://github.com/tutors-sdk/tutors-mono-repo/pull/651) | fix(reader): keep notebook pictures when the code style changes (dom) | 71 | 4 | 1 | 13.20 | yes |  | **−13** | −3 [PR #651 touches hotspot packages/svelte/course/src/course/services/course.svelte.ts (4 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/651/files#diff-591289a6032b0ce77d2f793c555ae4b8928975c79841152b88685d84fdb809c6); −10 [PR #651 changed Reader, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/651/files#diff-591289a6032b0ce77d2f793c555ae4b8928975c79841152b88685d84fdb809c6) |
| [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) | feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom) | 1172 | 31 | 8 | 1.58 | yes |  | **−13** | −3 [PR #654 touches 8 hotspots packages/svelte/utils/i18n/src/messages/fr.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/es.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/de.ts (5 of the last 6 releases) and 5 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/654/files#diff-6b04260c901911736eca0c9f57d6921cf6ec7c4c4308d209b08bfb4774bc8741); −10 [PR #654 changed Reader, Shared Packages, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/654/files#diff-0bed45cf539797293e19c127f2e5e79381503a0e1365f5bedffd4150035507b1) |
| [#665](https://github.com/tutors-sdk/tutors-mono-repo/pull/665) | fix(gen): the same PDFs give the same zip on every build (none) | 112 | 4 | 1 | 4.09 | yes |  | **−13** | −3 [PR #665 touches hotspot packages/jsr/gen/src/utils/file-utils.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/665/files#diff-66f12e85eb5d21ed255d523516d649282b98029d9f7eae2113f3a39a99024878); −10 [PR #665 changed Shared Packages, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/665/files#diff-66f12e85eb5d21ed255d523516d649282b98029d9f7eae2113f3a39a99024878) |
| [#671](https://github.com/tutors-sdk/tutors-mono-repo/pull/671) | release: merge 18.0.0 back to main and pin production to it (sbom, image-manifest) | 352 | 15 | 0 | no production lines | yes |  | **−10** | −10 [PR #671 changed Infrastructure, Reader, Live, Catalogue, Time, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/671/files#diff-c19c016987c6b7d3f8a014d7e4df17402c3557f0741538318a2b573727ddfff4) |
| [#632](https://github.com/tutors-sdk/tutors-mono-repo/pull/632) | course-rules: V022 warns when a card's .md holds writing Tutors never shows | 144 | 13 | 0 | 1.21 | yes |  | **−10** | −10 [PR #632 changed Shared Packages, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/632/files#diff-e87e62cad4d9620b66c90fa51631f42e0f08f5b109a45ebb5b10bbf8d900cd65) |
| [#658](https://github.com/tutors-sdk/tutors-mono-repo/pull/658) | build(ui): drop svelte-package; the UI packages export their source | 147 | 10 | 0 | no production lines | yes |  | **−10** | −10 [PR #658 changed Reader, Development but no changelog entry under v378ff0d7f9e36813f0f859a9d7475cef960b1cbe names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/658/files#diff-0e4d66190c620885f02d057e03c9ae358219a8f3b228a1b60ee3ca51e6fdb571) |
| 4 more | no deductions: #652, #644, #633, #672 | 476 | 12 |  |  |  |  | 0 |  |

- churn: reader 0 (median 213.5), catalogue 0 (median 52.5), live 0 (median 47.5), time 0 (median 76)
- hotspots: 50 file(s) changed in 3+ of the last 6 releases; touched this release: packages/svelte/course/src/course/services/course.svelte.ts, packages/svelte/utils/i18n/src/messages/fr.ts, packages/svelte/utils/i18n/src/messages/es.ts, packages/svelte/utils/i18n/src/messages/de.ts, packages/svelte/utils/i18n/src/messages/it.ts, packages/svelte/utils/i18n/src/messages/ga.ts, packages/svelte/utils/i18n/src/messages/en.ts, packages/svelte/course/src/markdown/services/markdown.svelte.ts, packages/jsr/model/src/utils/markdown-utils.ts, packages/jsr/gen/src/utils/file-utils.ts
- ownership: no file with 3+ authors
- orphans: 6 diff(s) with no changelog entry (pnpm release:changelog --json); entries not measured (CHANGELOG.md at 378ff0d7f9e36813f0f859a9d7475cef960b1cbe has no "### v378ff0d7f9e36813f0f859a9d7475cef960b1cbe" entries under a product section)
- tests: packages/jsr/course-rules 1.58, packages/jsr/create 5.25, packages/jsr/gen 4.09, packages/jsr/model 88.63, packages/svelte/course 2.31, packages/svelte/themes 10.91, packages/svelte/ui-components 54.54, packages/svelte/ui-navigators 44.31, packages/svelte/utils 39.39
- reviews: 10 approved, 0 not
- dependencies: no major bump; 1 new direct dependency (@shikijs/transformers)

Not measured: orphan entries (a changelog entry with no diff) (CHANGELOG.md at 378ff0d7f9e36813f0f859a9d7475cef960b1cbe has no "### v378ff0d7f9e36813f0f859a9d7475cef960b1cbe" entries under a product section).

_Contributor lines are for trends and glances, never for reviewing people: a first contribution is a fact and costs nothing on its own. Every deduction, with the PR, the file and the link, is in changes.json._

2026-12-14T17:06:29.169Z — exit code **1**

| step | result | report |
| --- | --- | --- |
| release | FAIL |  |

<details><summary>release: FAIL</summary>

## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.0.0` | `quay.io/tutors-sdk/tutors-reader:sha-378ff0d` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.0.0` | `quay.io/tutors-sdk/tutors-catalogue:sha-378ff0d` |
| live | `quay.io/tutors-sdk/tutors-live:18.0.0` | `quay.io/tutors-sdk/tutors-live:sha-378ff0d` |
| time | `quay.io/tutors-sdk/tutors-time:18.0.0` | `quay.io/tutors-sdk/tutors-time:sha-378ff0d` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` · rev `0d83a7c25e59` · version `18.0.0` | `sha256:3f0c7c67318f4a713ef75ed272a09329bec0a11ca17e37ee0858aa7c0bdc0f74` · rev `378ff0d7f9e3` · version `sha-378ff0d` |
| catalogue image | `sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:8b304458ff8085373720e7b331fc0aecc39e88c1866ed333595ed72f409666c6` · rev `378ff0d7f9e3` · version `sha-378ff0d` |
| live image | `sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:5ef6196d84636b7ec43a13f657b6e91ff4b419d74b81d7649fe998c3395fc93a` · rev `378ff0d7f9e3` · version `sha-378ff0d` |
| time image | `sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:798e486eab0099452b35dd3bcc8aabd47fbef789aedca25a5f86d00e8e05b1a5` · rev `378ff0d7f9e3` · version `sha-378ff0d` |

- 28 unclaimed diff(s)
- A/A consulted: clean at 2026-12-13T16:27:04.835Z
- In-run A/A (a to a2, 1 run, dom, network, console, headers, axe, focus; 6 journey(s)): clean. Reported, never gates.

### 28 unclaimed differences, 5 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `network` GET {{asset}} requested #× on a, #× on b (1 route: `GET /_app/immutable/chunks/{{hash}}.js`) | 12 | reader, catalogue | 12: `catalogue:home`, `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader-auth:rule-0587-calendar-assessments` and 6 more | catalogue:home: GET /_app/immutable/chunks/{{hash}}.js requested 9× on a, 10× on b |
| `network` GET /actor response schema changed: c#e#bb#a#ca#c#f# → #cad#e#f# | 10 | reader, live | 10: `live-auth:rule-0589-courses`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0586-turned-away` and 4 more | reader-auth:rule-0588-lecturer-locked: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `sbom` package bumped (1 package: `node`) | 4 | reader, catalogue, live, time | — | reader: package bumped: node 26.13.1 → 26.14.0 |
| `dom` semantic DOM differs (+# −# lines at line #) | 1 | reader | 1: `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −7 lines at line 83) |
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 1 | reader | 1: `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: 3.92% of pixels differ in 946×150 at (291, 304) (threshold 0.10%) |

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0588-content-lock`: Rule 0588 (exercises 0052, 0053, 0054): 5 differences in network
- `rule-0584-quiz-notebook-talk`: Rule 0584 (exercises 0047, 0049, 0050): 3 differences in network, screenshot
- `rule-0585-preferences`: Rule 0585 (exercises 0037, 0038, 0039): 3 differences in dom, network
- `rule-0586-private-course`: Rule 0586 (exercises 0011, 0267): 3 differences in network
- `rule-0587-calendar-llm`: Rule 0587 (exercises 0042, 0284): 2 differences in network
- `rule-0592-whiteboard`: Rule 0592 (exercises 0275, 0276): 2 differences in network
- `rule-0582-signed-in-lab`: Rule 0582 (exercises 0011, 0250, 0252, 0260, 0303, 0330): 1 difference in network
- `rule-0583-presence`: Rule 0583 (exercises 0046, 0064, 0280): 1 difference in network
- `rule-0589-live`: Rule 0589 (exercises 0330, 0335): 1 difference in network

### Unclaimed differences (28)

| artefact | scope | what changed |
|---|---|---|
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −7 lines at line 83) |
| `screenshot` | `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: 3.92% of pixels differ in 946×150 at (291, 304) (threshold 0.10%) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | catalogue:home: GET /_app/immutable/chunks/{{hash}}.js requested 9× on a, 10× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reference:course: GET /_app/immutable/chunks/{{hash}}.js requested 49× on a, 51× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reference:note: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 47× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-lecturer-locked: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 79× on b |
| `network` | `GET /actor` | reader-auth:rule-0588-lecturer-locked: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-student-hidden: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 79× on b |
| `network` | `GET /actor` | reader-auth:rule-0588-student-hidden: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-student-locked-card: GET /_app/immutable/chunks/{{hash}}.js requested 47× on a, 49× on b |
| `network` | `GET /actor` | live-auth:rule-0589-courses: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0582-course: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0583-profile-menu: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0584-talk-slide-2: GET /_app/immutable/chunks/{{hash}}.js requested 81× on a, 83× on b |
| `network` | `GET /actor` | reader-auth:rule-0584-talk-slide-2: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0585-course-dark: GET /_app/immutable/chunks/{{hash}}.js requested 124× on a, 128× on b |
| `network` | `GET /actor` | reader-auth:rule-0585-course-dark: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0586-turned-away: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 79× on b |
| `network` | `GET /actor` | reader-auth:rule-0586-turned-away: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0586-turned-away-again: GET /_app/immutable/chunks/{{hash}}.js requested 47× on a, 49× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0587-calendar-assessments: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 79× on b |
| `network` | `GET /actor` | reader-auth:rule-0587-calendar-assessments: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0592-stroke-saved: GET /_app/immutable/chunks/{{hash}}.js requested 78× on a, 80× on b |
| `network` | `GET /actor` | reader-auth:rule-0592-stroke-saved: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `sbom` | `reader/node` | reader: package bumped: node 26.13.1 → 26.14.0 |
| `sbom` | `catalogue/node` | catalogue: package bumped: node 26.13.1 → 26.14.0 |
| `sbom` | `live/node` | live: package bumped: node 26.13.1 → 26.14.0 |
| `sbom` | `time/node` | time: package bumped: node 26.13.1 → 26.14.0 |

<details><summary>Detail of 2 difference(s)</summary>

`dom` `reader-auth:rule-0585-preferences-after-reload`

```
     - text: Code Style
     - combobox "Code Style":
-      - option "Ayu Dark" [selected]
-      - option "Monokai"
-      - option "GitHub Dark"
-      - option "Night Owl"
-      - option "Solarized Light"
-      - option "GitHub Light"
-      - option "Catppuccin Latte"
+      - option "Match light/dark" [selected]
   - region "Content & language":
     - text: Language
```

`screenshot` `reader-auth:rule-0584-notebook-cell-2`

```
diff image: diff/rule-0584-quiz-notebook-talk-1/reader-auth_rule-0584-notebook-cell-2.png
```

</details>

Claim each one in the release's `claims.yaml` with the Rule or changelog entry that intends it, or fix it.

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | holds |
| catalogue | 1 finding (1 on production too) | holds | holds |
| live | 1 finding (1 on production too) | holds | holds |
| time | 1 finding (1 on production too) | holds | holds |

### Informing (41; 41 unclaimed): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

| engine | scope | what it found | level | claimed by |
|---|---|---|---|---|
| `image-hardening` | `reader/unrecorded-base` | reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `catalogue/unrecorded-base` | catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `live/unrecorded-base` | live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `time/unrecorded-base` | time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `asset-graph` | `reader` | reader: the asset graph changed: 185 → 185 immutable requests (JS 154 → 154, CSS 31 → 31), 1.0 MB → 1.0 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `catalogue` | catalogue: the asset graph changed: 19 → 20 immutable requests (JS 15 → 16, CSS 4 → 4), 313 KB → 315 KB; 1 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live` | live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 324 KB → 325 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reader-auth` | reader-auth: the asset graph changed: 1253 → 1273 immutable requests (JS 1080 → 1100, CSS 173 → 173), 10.1 MB → 10.0 MB; 9 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reference` | reference: the asset graph changed: 133 → 137 immutable requests (JS 111 → 115, CSS 22 → 22), 1.2 MB → 1.2 MB; 2 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live-auth` | live-auth: the asset graph changed: 190 → 190 immutable requests (JS 160 → 160, CSS 30 → 30), 1.3 MB → 1.3 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `time-auth` | time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 3.6 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 358.1 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 316.8 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 317.1 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 321.9 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 1.19 ms | 2.4 ms |
| b | 601 | 0 | 0 | 1.06 ms | 1.99 ms |

<details><summary>Informational (63)</summary>

- `runtime` container posture collected for catalogue, live, reader, reader-auth, time on both sides (compose)
- `startup` startup time collected on both sides (compose, 5 restart(s) per app)
- `image-hardening` reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `build-provenance` reader: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/heads/main
- `build-provenance` catalogue: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/heads/main
- `build-provenance` live: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/heads/main
- `build-provenance` time: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/heads/main
- `vuln-ceiling` reader: vuln-ceiling holds on b: 101 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` catalogue: vuln-ceiling holds on b: 101 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` live: vuln-ceiling holds on b: 101 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` time: vuln-ceiling holds on b: 101 advisories scanned, 17 critical or high, none with a fix available
- `asset-graph` reader: the asset graph changed: 185 → 185 immutable requests (JS 154 → 154, CSS 31 → 31), 1.0 MB → 1.0 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` catalogue: the asset graph changed: 19 → 20 immutable requests (JS 15 → 16, CSS 4 → 4), 313 KB → 315 KB; 1 network and 0 headers difference(s) are this churn
- `asset-graph` live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 324 KB → 325 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reader-auth: the asset graph changed: 1253 → 1273 immutable requests (JS 1080 → 1100, CSS 173 → 173), 10.1 MB → 10.0 MB; 9 network and 0 headers difference(s) are this churn
- `asset-graph` reference: the asset graph changed: 133 → 137 immutable requests (JS 111 → 115, CSS 22 → 22), 1.2 MB → 1.2 MB; 2 network and 0 headers difference(s) are this churn
- `asset-graph` live-auth: the asset graph changed: 190 → 190 immutable requests (JS 160 → 160, CSS 30 → 30), 1.3 MB → 1.3 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 3.6 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn
- `slo` reader-availability: 100.0% of 31 reader requests not 5xx on b (its /metrics across the journeys), objective 99.90% (harness floor; monorepo 99.50%): holds
- `slo` reader-availability: 100.0% of 601 reader requests not 5xx on b (the k6 load leg), objective 99.90% (harness floor; monorepo 99.50%): holds
- `slo` reader-latency: 100.0% of 31 reader requests under 1s on b (its /metrics across the journeys), objective 99.0% (harness floor; monorepo 95.0%): holds
- `slo` reader-latency: 100.0% of 601 reader requests under 1s on b (the k6 load leg), objective 99.0% (harness floor; monorepo 95.0%): holds
- `slo` catalogue-availability: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` catalogue-latency: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-availability: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-latency: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-availability: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-latency: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` reader-latency-tail: 100.0% of 31 reader requests under 2.5s on b (its /metrics across the journeys), objective 99.0%: holds
- `slo` reader-latency-tail: 100.0% of 601 reader requests under 2.5s on b (the k6 load leg), objective 99.0%: holds
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `headers-policy` catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)

</details>

<sub>harness 1.67.2 (ce5e29b73455, contract 1.67.2) · 2026-12-14T17:06:29.169Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×6979, persistence-stub-requests×290, oauth-callback-state×110, media-range-status×42, chromium-compute-pressure-policy×2, hashed-assets×21367, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>


</details>
