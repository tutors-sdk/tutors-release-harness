## Release gate: sha-1a72ad5 beside 18.0.0

**Gate: FAIL**

#### New since the last forecast

**0 new, 0 gone** in the unclaimed set since the forecast of 2026-12-19T10:07:40.367Z (`sha-8190184`), beside the same baseline `18.0.0`.

#### Causes and the PRs behind them

7 causes, 7 with a PR named. Merged since the forecast of `sha-8190184`: [#706](https://github.com/tutors-sdk/tutors-mono-repo/pull/706), [#711](https://github.com/tutors-sdk/tutors-mono-repo/pull/711), [#736](https://github.com/tutors-sdk/tutors-mono-repo/pull/736), [#676](https://github.com/tutors-sdk/tutors-mono-repo/pull/676), [#738](https://github.com/tutors-sdk/tutors-mono-repo/pull/738). No cause is new since then. Each is matched by path: the PRs whose files touch what the cause is about, ranked by the direct ones (the app's own source for a page, a Dockerfile for an image) before the indirect (the shared packages, a manifest). A lead to ask, never a verdict.

| cause | differences | PRs |
| --- | --- | --- |
| network: GET {{asset}} requested #× on a, #× on b | 20 | [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) (50 files, 22 direct), [#646](https://github.com/tutors-sdk/tutors-mono-repo/pull/646) (12 files, 7 direct), [#696](https://github.com/tutors-sdk/tutors-mono-repo/pull/696) (4 files) and 22 more |
| sbom: package bumped | 13 | [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) (8 files, 2 direct), [#652](https://github.com/tutors-sdk/tutors-mono-repo/pull/652) (2 files, 1 direct), [#707](https://github.com/tutors-sdk/tutors-mono-repo/pull/707) (1 file) and 13 more |
| axe: new axe violation on b | 7 | [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) (46 files, 18 direct), [#646](https://github.com/tutors-sdk/tutors-mono-repo/pull/646) (12 files, 7 direct), [#696](https://github.com/tutors-sdk/tutors-mono-repo/pull/696) (4 files) and 22 more |
| dom: semantic DOM differs (+# −# lines at line #) | 3 | [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) (46 files, 18 direct), [#646](https://github.com/tutors-sdk/tutors-mono-repo/pull/646) (12 files, 7 direct), [#696](https://github.com/tutors-sdk/tutors-mono-repo/pull/696) (4 files) and 22 more |
| network: POST /api/analytics requested #× on a, #× on b | 1 | [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) (46 files, 18 direct), [#646](https://github.com/tutors-sdk/tutors-mono-repo/pull/646) (12 files, 7 direct), [#696](https://github.com/tutors-sdk/tutors-mono-repo/pull/696) (4 files) and 22 more |
| persistence: RPC record_page_view — # row(s) on a, # on b | 1 | [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) (46 files, 18 direct), [#646](https://github.com/tutors-sdk/tutors-mono-repo/pull/646) (12 files, 7 direct), [#696](https://github.com/tutors-sdk/tutors-mono-repo/pull/696) (4 files) and 22 more |
| screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) | 1 | [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) (46 files, 18 direct), [#646](https://github.com/tutors-sdk/tutors-mono-repo/pull/646) (12 files, 7 direct), [#696](https://github.com/tutors-sdk/tutors-mono-repo/pull/696) (4 files) and 22 more |

**No RCS: Gate FAIL. The Gate wins: no number talks a FAIL back on. The dimensions are shown for the 5 Whys, not for a decision.**

#### Claims owed (7)

One draft claim per cause, its scope narrowed and checked against this forecast's unclaimed differences: together they cover all 46, and none takes another cause's. Paste them under `claims:` in `release/claims.yaml` and name the Rule that intends each (`rule: "????"` is refused until you do), or drop `rule` and give the CHANGELOG entry as the reason, or fix the difference and drop its draft. On a forecast this takes the glance's place; the glance stays for release candidates.

```yaml
  # network: GET {{asset}} requested #× on a, #× on b: covers its 20 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /_app/immutable/chunks/\\{\\{hash\\}\\}.js"
    rule: "????"
    reason: "GET {{asset}} requested #× on a, #× on b: 20 differences (reader, catalogue, live; 20 pages; 1 name); likely #681, #646, #696"
  # sbom: package bumped: covers its 13 differences. Name the Rule that intends it, or fix it.
  - artefact: "sbom"
    scope: "*/{login,node,passwd,source-map-js}"
    rule: "????"
    reason: "package bumped: 13 differences (reader, catalogue, live, time; 4 packages); likely #681, #652, #707"
  # axe: new axe violation on b: covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "axe"
    scope: "reader-auth:{course,rule-0582-course,rule-0583-profile-menu,rule-0588-lecturer-locked,rule-0588-student-locked-card}"
    rule: "????"
    reason: "new axe violation on b: 7 differences (reader; 5 pages; 2 names); likely #681, #646, #696"
  # dom: semantic DOM differs (+# −# lines at line #): covers its 3 differences. Name the Rule that intends it, or fix it.
  - artefact: "dom"
    scope: "{reader-auth:rule-0585-preferences-after-reload,reader:search,reader:search-results}"
    rule: "????"
    reason: "semantic DOM differs (+# −# lines at line #): 3 differences (reader; 3 pages); likely #681, #646, #696"
  # network: POST /api/analytics requested #× on a, #× on b: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "POST /api/analytics"
    rule: "????"
    reason: "POST /api/analytics requested #× on a, #× on b: 1 difference (reader; 1 page); likely #681, #646, #696"
  # persistence: RPC record_page_view — # row(s) on a, # on b: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "persistence"
    scope: "rule-0583-presence/record_page_view"
    rule: "????"
    reason: "RPC record_page_view — # row(s) on a, # on b: 1 difference; likely #681, #646, #696"
  # screenshot: #% of pixels differ in #×# at (#, #) (threshold #%): covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "screenshot"
    scope: "reader-auth:rule-0584-notebook-cell-2"
    rule: "????"
    reason: "#% of pixels differ in #×# at (#, #) (threshold #%): 1 difference (reader; 1 page); likely #681, #646, #696"
```

7 of 8 dimensions measured (weight 95 of 100, renormalised); the rest are not measured and not counted.

| dimension | weight | score | floor | where it lost points |
| --- | --- | --- | --- | --- |
| Claim coverage | 20 | **0** |  | −20 unclaimed: dom /search/localhost:8080: reader:search: semantic DOM differs (+1 −0 lines at line 39); −20 unclaimed: dom /search/localhost:8080?q=reference+material: reader:search-results: semantic DOM differs (+1 −0 lines at line 39); −20 unclaimed: dom /course/harness-rules: reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −7 lines at line 83); −20 unclaimed: screenshot /notebook/harness-rules/unit-1/topic-01/notebook-01: reader-auth:rule-0584-notebook-cell-2: 3.92% of pixels differ in 946×150 at (291, 304) (threshold 0.10%); −20 unclaimed: network /: reader:home: GET /_app/immutable/chunks/{{hash}}.js requested 37× on a, 39× on b (and 41 more like it, not counted again: report.html#differences) |
| Noise health | 15 | **80** |  | −5 mask realtime-rest-fallback-warning fired nothing in this run (a mask that never fires is a mask to delete); −5 mask chromium-compute-pressure-policy fired nothing in this run (a mask that never fires is a mask to delete); −5 mask course-media-http2-reset fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-encoding fired nothing in this run (a mask that never fires is a mask to delete) (and 1 more like it, not counted again) |
| Statistical margin | 10 | **100** |  | — |
| Rehearsals | 10 | **100** |  | — |
| Test signal | 15 | **0** | **breached** | −30 mutation score 72.73% on @tutors/i18n, below 80%; −30 mutation score 46.15% on @tutors/themes, below 80%; −30 mutation score 72.5% on @tutors/tutors-cli, below 80%; −30 mutation score 57.08% on @tutors/ui-navigators, below 80%; −30 mutation score 27.85% on @tutors/ui-primitives, below 80% |
| Requirements traceability | 10 | **0** | **breached** | floor 26 orphan changes between the tags (a changelog entry with no diff, or a diff with no entry); each costs change risk its points; −20 changelog entry "#651 fix(reader): keep notebook pictures when the code style changes (dom)" has no EARS file; −10 changelog entry "#651 fix(reader): keep notebook pictures when the code style changes (dom)" has no claim; −10 changelog entry "#654 feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)" has no claim; −20 changelog entry "#683 fix(model): the last week of a course calendar can be the current week (dom)" has no EARS file; −10 changelog entry "#683 fix(model): the last week of a course calendar can be the current week (dom)" has no claim; −10 changelog entry "#684 fix(reader): tree nodes keyed by position, cards without properties, only offered modes stored (dom)" has no claim; −10 changelog entry "#686 fix(reader): tree unit names, wall and Resources heading order, one calendar arrow (axe, dom, screenshot)" has no claim; −10 changelog entry "#687 fix(i18n): translate the course tree, wall links, "On this page" and the error page; fix the French skip link (dom)" has no claim; −20 changelog entry "#685 fix(gen): strip every carriage return, and keep the OKF schema pattern linear (none)" has no EARS file; −10 changelog entry "#688 feat(db): revoke the anon access to student data and content-lock writes (migration, image-manifest)" has no claim; −20 changelog entry "#691 fix(validator): manage the Netlify publish directory in site settings (none)" has no EARS file; −20 changelog entry "#699 fix(gen): address a first batch of SonarCloud findings (logs)" has no EARS file; −10 changelog entry "#699 fix(gen): address a first batch of SonarCloud findings (logs)" has no claim; −10 changelog entry "#695 fix(reader): accept Live activity only from a signed-in session and narrow the Live budget claim to the server (migration, network, realtime)" has no claim; −10 changelog entry "#696 fix(reader): open shared whiteboards only to those their course admits, in rooms of their own (network, persistence)" has no claim; −20 changelog entry "#718 fix(reader): containers accept whiteboard saves up to the route's 4 MiB limit (image-manifest)" has no EARS file; −10 changelog entry "#718 fix(reader): containers accept whiteboard saves up to the route's 4 MiB limit (image-manifest)" has no claim; −10 changelog entry "#697 fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)" has no claim; −20 changelog entry "#730 fix(release): read large changelogs and claims directly from disk (none)" has no EARS file; −20 changelog entry "#727 fix: clear SonarCloud's security findings (network, image-manifest)" has no EARS file; −10 changelog entry "#727 fix: clear SonarCloud's security findings (network, image-manifest)" has no claim; −20 changelog entry "#731 fix: clear SonarCloud's reliability findings (none)" has no EARS file; −10 changelog entry "#706 fix(reader): limit Live activity posts per signed-in student (network)" has no claim; −10 changelog entry "#711 fix(reader): save personal whiteboards only for admitted courses, up to 50 per student (network, persistence)" has no claim; −10 claim 1 (migration tutors-connect-users:anon_*) names #321, not between 18.0.0 and 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed traces to no changelog entry; −10 claim 2 (migration learning_records:anon_*) names #321, not between 18.0.0 and 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed traces to no changelog entry; −10 claim 3 (migration calendar:anon_*) names #321, not between 18.0.0 and 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed traces to no changelog entry; −10 claim 4 (migration tutors-connect-latest:anon_insert) names #321, not between 18.0.0 and 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed traces to no changelog entry; −10 claim 5 (migration tutors-connect-latest:anon_update) names #321, not between 18.0.0 and 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed traces to no changelog entry; −10 claim 6 (migration tutors-connect-courses:anon_insert) names #321, not between 18.0.0 and 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed traces to no changelog entry; −10 claim 7 (migration tutors-connect-courses:anon_update) names #321, not between 18.0.0 and 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed traces to no changelog entry; −10 claim 8 (migration tutors-connect-courses:anon_delete) names #321, not between 18.0.0 and 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed traces to no changelog entry |
| Change risk | 15 | **0** |  | −10 PR #671 changed Infrastructure, Reader, Live, Catalogue, Time, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #632 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #651 touches hotspot packages/svelte/course/src/course/services/course.svelte.ts (4 of the last 6 releases); −10 PR #651 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #654 touches 8 hotspots packages/svelte/utils/i18n/src/messages/fr.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/es.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/de.ts (5 of the last 6 releases) and 5 more; −10 PR #654 changed Reader, Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #658 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #665 touches hotspot packages/jsr/gen/src/utils/file-utils.ts (3 of the last 6 releases); −10 PR #665 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #682 changed Reader but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #683 touches hotspot packages/jsr/model/src/utils/course-utils.ts (3 of the last 6 releases); −10 PR #683 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #684 touches hotspot packages/svelte/ui-primitives/src/components/LoContextTreeView.svelte (3 of the last 6 releases); −10 PR #684 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #686 touches hotspot packages/svelte/ui-primitives/src/components/LoContextTreeView.svelte (3 of the last 6 releases); −10 PR #686 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #687 touches 7 hotspots packages/svelte/utils/i18n/src/messages/fr.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/es.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/de.ts (5 of the last 6 releases) and 4 more; −10 PR #687 changed 164 production lines in packages/svelte/utils with 24 test lines (0.15): below 0.2; −10 PR #687 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #685 touches hotspot packages/jsr/gen/src/utils/file-utils.ts (3 of the last 6 releases); −10 PR #685 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #681 touches 6 hotspots src/services/community/src/utils/supabase-client.ts (3 of the last 6 releases), src/services/community/src/services/presence.svelte.ts (3 of the last 6 releases), src/apps/reader/playwright.config.ts (3 of the last 6 releases) and 3 more; −5 catalogue churn 107 lines, above 2× its median of 52.5 over the last 6 releases; PR #681 is the largest part (30 lines); −10 PR #681 changed Reader, Live, Catalogue, Time, Shared Packages, Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #707 changed Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #699 touches 3 hotspots src/services/identity/connect/src/services/connect.svelte.ts (3 of the last 6 releases), src/services/community/src/utils/error-transport.ts (3 of the last 6 releases), src/course/generator/src/tutors.ts (3 of the last 6 releases); −10 PR #699 changed Reader, Shared Packages, Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #695 changed Reader, Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #718 changed Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #713 changed Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #717 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #714 changed Reader, Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #720 changed Infrastructure but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #690 changed Infrastructure but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #678 changed Reader but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −5 reader churn 1417 lines, above 2× its median of 213.5 over the last 6 releases; PR #646 is the largest part (895 lines); −10 PR #646 changed Reader, Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #697 touches hotspot src/services/identity/connect/src/services/connect.svelte.ts (3 of the last 6 releases); −5 src/services/identity/connect/src/services/connect.svelte.ts had 3 authors this release (PR #699, PR #678, PR #646, PR #697, PR #732): no one holds the whole picture; −10 PR #697 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −10 PR #722 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it; −3 PR #732 touches 3 hotspots src/services/community/src/utils/supabase-client.ts (3 of the last 6 releases), src/services/identity/connect/src/services/connect.svelte.ts (3 of the last 6 releases), src/course/creation/src/cli.ts (3 of the last 6 releases) |
| Post-deploy history | 5 | not measured |  | needs the last release's post-deploy record: pass --post-deploy <its run dir or report.json> |

_Visual management: never an input to the gate or the exit code. Every deduction names its evidence in confidence.json._

#### Change risk per PR

**Change risk 0 (100 − 321), v18.0.0..1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed: 27 of 57 PRs carry a finding.**

| PR | title | churn | files | hotspots | tests ÷ production | reviewed | first contribution | points | where the points went |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [#687](https://github.com/tutors-sdk/tutors-mono-repo/pull/687) | fix(i18n): translate the course tree, wall links, "On this page" and the error page; fix the French skip link (dom) | 289 | 12 | 7 | 0.31 | yes |  | **−23** | −3 [PR #687 touches 7 hotspots packages/svelte/utils/i18n/src/messages/fr.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/es.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/de.ts (5 of the last 6 releases) and 4 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/687/files#diff-6b04260c901911736eca0c9f57d6921cf6ec7c4c4308d209b08bfb4774bc8741); −10 [PR #687 changed 164 production lines in packages/svelte/utils with 24 test lines (0.15): below 0.2](https://github.com/tutors-sdk/tutors-mono-repo/pull/687/files#diff-6b04260c901911736eca0c9f57d6921cf6ec7c4c4308d209b08bfb4774bc8741); −10 [PR #687 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/687/files#diff-b40b17c22411e18933bba1b4e8179db964c687df979595ec583f832eab50c029) |
| [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) | chore(repo): group the code by area under src/, the rung 10 layout (image-manifest) | 8036 | 602 | 6 | 22.00 | yes |  | **−18** | −3 [PR #681 touches 6 hotspots src/services/community/src/utils/supabase-client.ts (3 of the last 6 releases), src/services/community/src/services/presence.svelte.ts (3 of the last 6 releases), src/apps/reader/playwright.config.ts (3 of the last 6 releases) and 3 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/681/files#diff-f000a6ebf34eea8ae9732bfcbc0829270c441be796fe4c13663d0ce842530d78); −5 [catalogue churn 107 lines, above 2× its median of 52.5 over the last 6 releases; PR #681 is the largest part (30 lines)](https://github.com/tutors-sdk/tutors-mono-repo/pull/681/files#diff-524164666483ac8ef98b512a7986ef12ff4690fc38ee4af7dd4c4f02ad9aea59); −10 [PR #681 changed Reader, Live, Catalogue, Time, Shared Packages, Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/681/files#diff-28802fbf11c83a2eee09623fb192785e7ca92a3f40602a517c011b947a1822d3) |
| [#697](https://github.com/tutors-sdk/tutors-mono-repo/pull/697) | fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence) | 267 | 8 | 1 | 4.68 | yes |  | **−18** | −3 [PR #697 touches hotspot src/services/identity/connect/src/services/connect.svelte.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/697/files#diff-f40f078b3f7d1a96e68075870b26c9525fc80cf0cc7e92335362d5ff3280ff4c); −5 [src/services/identity/connect/src/services/connect.svelte.ts had 3 authors this release (PR #699, PR #678, PR #646, PR #697, PR #732): no one holds the whole picture](https://github.com/tutors-sdk/tutors-mono-repo/pull/697/files#diff-f40f078b3f7d1a96e68075870b26c9525fc80cf0cc7e92335362d5ff3280ff4c); −10 [PR #697 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/697/files#diff-f40f078b3f7d1a96e68075870b26c9525fc80cf0cc7e92335362d5ff3280ff4c) |
| [#646](https://github.com/tutors-sdk/tutors-mono-repo/pull/646) | Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF | 2000 | 38 | 0 | 0.60 | yes |  | **−15** | −5 [reader churn 1417 lines, above 2× its median of 213.5 over the last 6 releases; PR #646 is the largest part (895 lines)](https://github.com/tutors-sdk/tutors-mono-repo/pull/646/files#diff-f7aa0c4f66580f45709fcbf2d7b5a65efa6513dd956fbb55549900734157f4f0); −10 [PR #646 changed Reader, Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/646/files#diff-a4aa1315bc03c8d50c40e659b443013e1dfd523b3ed1f6d2a3c422d32c76a8f6) |
| [#651](https://github.com/tutors-sdk/tutors-mono-repo/pull/651) | fix(reader): keep notebook pictures when the code style changes (dom) | 71 | 4 | 1 | 13.20 | yes |  | **−13** | −3 [PR #651 touches hotspot packages/svelte/course/src/course/services/course.svelte.ts (4 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/651/files#diff-591289a6032b0ce77d2f793c555ae4b8928975c79841152b88685d84fdb809c6); −10 [PR #651 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/651/files#diff-591289a6032b0ce77d2f793c555ae4b8928975c79841152b88685d84fdb809c6) |
| [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) | feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom) | 1172 | 31 | 8 | 1.58 | yes |  | **−13** | −3 [PR #654 touches 8 hotspots packages/svelte/utils/i18n/src/messages/fr.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/es.ts (5 of the last 6 releases), packages/svelte/utils/i18n/src/messages/de.ts (5 of the last 6 releases) and 5 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/654/files#diff-6b04260c901911736eca0c9f57d6921cf6ec7c4c4308d209b08bfb4774bc8741); −10 [PR #654 changed Reader, Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/654/files#diff-0bed45cf539797293e19c127f2e5e79381503a0e1365f5bedffd4150035507b1) |
| [#665](https://github.com/tutors-sdk/tutors-mono-repo/pull/665) | fix(gen): the same PDFs give the same zip on every build (none) | 112 | 4 | 1 | 4.09 | yes |  | **−13** | −3 [PR #665 touches hotspot packages/jsr/gen/src/utils/file-utils.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/665/files#diff-66f12e85eb5d21ed255d523516d649282b98029d9f7eae2113f3a39a99024878); −10 [PR #665 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/665/files#diff-66f12e85eb5d21ed255d523516d649282b98029d9f7eae2113f3a39a99024878) |
| [#683](https://github.com/tutors-sdk/tutors-mono-repo/pull/683) | fix(model): the last week of a course calendar can be the current week (dom) | 43 | 2 | 1 | 1.87 | yes |  | **−13** | −3 [PR #683 touches hotspot packages/jsr/model/src/utils/course-utils.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/683/files#diff-074e5ec05f0d38334752f94933e706cdb5b7c1053d1667fc3d6a48f1dfb32fc0); −10 [PR #683 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/683/files#diff-074e5ec05f0d38334752f94933e706cdb5b7c1053d1667fc3d6a48f1dfb32fc0) |
| [#684](https://github.com/tutors-sdk/tutors-mono-repo/pull/684) | fix(reader): tree nodes keyed by position, cards without properties, only offered modes stored (dom) | 133 | 9 | 1 | 7.80 | yes |  | **−13** | −3 [PR #684 touches hotspot packages/svelte/ui-primitives/src/components/LoContextTreeView.svelte (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/684/files#diff-3805a328d2572205ef2f52b7b2b8eb8164c3c1dc10b3c867d195122994548757); −10 [PR #684 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/684/files#diff-60035c4a1f9e56b3e26fb0801e9c077ed2540d6415bd2f3fdf9d83d4cb7af029) |
| [#686](https://github.com/tutors-sdk/tutors-mono-repo/pull/686) | fix(reader): tree unit names, wall and Resources heading order, one calendar arrow (axe, dom, screenshot) | 84 | 8 | 1 | 5.46 | yes |  | **−13** | −3 [PR #686 touches hotspot packages/svelte/ui-primitives/src/components/LoContextTreeView.svelte (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/686/files#diff-3805a328d2572205ef2f52b7b2b8eb8164c3c1dc10b3c867d195122994548757); −10 [PR #686 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/686/files#diff-b40b17c22411e18933bba1b4e8179db964c687df979595ec583f832eab50c029) |
| [#685](https://github.com/tutors-sdk/tutors-mono-repo/pull/685) | fix(gen): strip every carriage return, and keep the OKF schema pattern linear (none) | 63 | 5 | 1 | 4.10 | yes |  | **−13** | −3 [PR #685 touches hotspot packages/jsr/gen/src/utils/file-utils.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/685/files#diff-66f12e85eb5d21ed255d523516d649282b98029d9f7eae2113f3a39a99024878); −10 [PR #685 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/685/files#diff-66f12e85eb5d21ed255d523516d649282b98029d9f7eae2113f3a39a99024878) |
| [#699](https://github.com/tutors-sdk/tutors-mono-repo/pull/699) | fix(gen): address a first batch of SonarCloud findings (logs) | 299 | 33 | 3 | 2.59 | yes |  | **−13** | −3 [PR #699 touches 3 hotspots src/services/identity/connect/src/services/connect.svelte.ts (3 of the last 6 releases), src/services/community/src/utils/error-transport.ts (3 of the last 6 releases), src/course/generator/src/tutors.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/699/files#diff-f40f078b3f7d1a96e68075870b26c9525fc80cf0cc7e92335362d5ff3280ff4c); −10 [PR #699 changed Reader, Shared Packages, Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/699/files#diff-0e9d4ffb1cda91e52cab8135358e27ce2fdfe9bcfa36c73233e11199b09249bf) |
| [#671](https://github.com/tutors-sdk/tutors-mono-repo/pull/671) | release: merge 18.0.0 back to main and pin production to it (sbom, image-manifest) | 352 | 15 | 0 | no production lines | yes |  | **−10** | −10 [PR #671 changed Infrastructure, Reader, Live, Catalogue, Time, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/671/files#diff-c19c016987c6b7d3f8a014d7e4df17402c3557f0741538318a2b573727ddfff4) |
| [#632](https://github.com/tutors-sdk/tutors-mono-repo/pull/632) | course-rules: V022 warns when a card's .md holds writing Tutors never shows | 144 | 13 | 0 | 1.21 | yes |  | **−10** | −10 [PR #632 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/632/files#diff-e87e62cad4d9620b66c90fa51631f42e0f08f5b109a45ebb5b10bbf8d900cd65) |
| [#658](https://github.com/tutors-sdk/tutors-mono-repo/pull/658) | build(ui): drop svelte-package; the UI packages export their source | 147 | 10 | 0 | no production lines | yes |  | **−10** | −10 [PR #658 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/658/files#diff-0e4d66190c620885f02d057e03c9ae358219a8f3b228a1b60ee3ca51e6fdb571) |
| [#682](https://github.com/tutors-sdk/tutors-mono-repo/pull/682) | test(reader): pin the browser clock inside the reference course's semester for the calendar tests (none) | 19 | 3 | 0 | no production lines | yes |  | **−10** | −10 [PR #682 changed Reader but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/682/files#diff-b95d0dd8a116dc2d59c3f7ea2a20342d216e5c2f820452535f486ba9fe5265ef) |
| [#707](https://github.com/tutors-sdk/tutors-mono-repo/pull/707) | ci: pull nothing from Docker Hub; images still publish to quay.io (image-manifest) | 400 | 19 | 0 | no production lines | yes |  | **−10** | −10 [PR #707 changed Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/707/files#diff-a36c2b23480830b1d23bfca9ee3e98f172b1bee39d034c06780f9790dcd8c3f4) |
| [#695](https://github.com/tutors-sdk/tutors-mono-repo/pull/695) | fix(reader): accept Live activity only from a signed-in session and narrow the Live budget claim to the server (migration, network, realtime) | 274 | 15 | 0 | 6.90 | yes |  | **−10** | −10 [PR #695 changed Reader, Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/695/files#diff-9a35b27b8886d5e9798c93544088b392ee7a5e0da29b623307485719976fbd7e) |
| [#718](https://github.com/tutors-sdk/tutors-mono-repo/pull/718) | fix(reader): containers accept whiteboard saves up to the route's 4 MiB limit (image-manifest) | 188 | 4 | 0 | no production lines | yes |  | **−10** | −10 [PR #718 changed Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/718/files#diff-dd2c0eb6ea5cfc6c4bd4eac30934e2d5746747af48fef6da689e85b752f39557) |
| [#713](https://github.com/tutors-sdk/tutors-mono-repo/pull/713) | ci: name the project's images by their quay.io names everywhere, and explain the container strategy (none) (image-manifest) | 253 | 23 | 0 | no production lines | yes |  | **−10** | −10 [PR #713 changed Infrastructure, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/713/files#diff-a36c2b23480830b1d23bfca9ee3e98f172b1bee39d034c06780f9790dcd8c3f4) |
| [#717](https://github.com/tutors-sdk/tutors-mono-repo/pull/717) | fix(reader): the body size limit counts bytes rather than characters (none) | 113 | 3 | 0 | 2.77 | yes |  | **−10** | −10 [PR #717 changed Reader, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/717/files#diff-a8df8ac9c33e29ee42f9a29c2711ecf58c9e710ad72875267d0632b0a8de6fcf) |
| [#714](https://github.com/tutors-sdk/tutors-mono-repo/pull/714) | docs: architecture for the src layout (none) | 2488 | 12 | 0 | no production lines | yes |  | **−10** | −10 [PR #714 changed Reader, Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/714/files#diff-6327772b85250c5af0b69bbfe124d3c09e1637414f6d2ffb54cfa4a6dca66a1a) |
| [#720](https://github.com/tutors-sdk/tutors-mono-repo/pull/720) | build(deps): bump prometheus/prometheus from v3.16.0 to v3.17.0 in /operate/observability | 2 | 1 | 0 | no production lines | yes |  | **−10** | −10 [PR #720 changed Infrastructure but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/720/files#diff-0856e8be49a0281d787186b6b9d503c6ade90565cc5ba6e9ec5bbad8585b728d) |
| [#690](https://github.com/tutors-sdk/tutors-mono-repo/pull/690) | build(deps): bump library/node from 26.14.0-bookworm-slim to 26.15.0-bookworm-slim | 2 | 1 | 0 | no production lines | yes |  | **−10** | −10 [PR #690 changed Infrastructure but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/690/files#diff-dd2c0eb6ea5cfc6c4bd4eac30934e2d5746747af48fef6da689e85b752f39557) |
| [#678](https://github.com/tutors-sdk/tutors-mono-repo/pull/678) | test(reader): the step-list test waits for each move to commit before the next (none) | 8 | 1 | 0 | no production lines | yes |  | **−10** | −10 [PR #678 changed Reader but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/678/files#diff-34b8eaedc2ed2c1b129671a78b9e2c2b89766e798e360e37e299647e1ce1591d) |
| [#722](https://github.com/tutors-sdk/tutors-mono-repo/pull/722) | chore(tutors): move the tutors npm package to 5.5.0 (none) | 22 | 11 | 0 | 0.33 | yes |  | **−10** | −10 [PR #722 changed Shared Packages, Development but no changelog entry under v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/722/files#diff-18f417b263eb9bccf7bfd9000f9b2daf232354c182f5c86412c2c1a989fed13c) |
| [#732](https://github.com/tutors-sdk/tutors-mono-repo/pull/732) | refactor: clear SonarCloud's maintainability findings (none) | 527 | 52 | 3 | 1.33 | yes |  | **−3** | −3 [PR #732 touches 3 hotspots src/services/community/src/utils/supabase-client.ts (3 of the last 6 releases), src/services/identity/connect/src/services/connect.svelte.ts (3 of the last 6 releases), src/course/creation/src/cli.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/732/files#diff-f000a6ebf34eea8ae9732bfcbc0829270c441be796fe4c13663d0ce842530d78) |
| 30 more | no deductions: #652, #644, #633, #672, #689, #688, #691, #692, #701, #698, #700, #703, #716, #712, #694, #696, #702, #693, #719, #709, #730, #727, #731, #726, #728, #706, #711, #736, #676, #738 | 10384 | 317 |  |  |  |  | 0 |  |

- churn: reader 1417 (median 213.5) ABOVE 2×, catalogue 107 (median 52.5) ABOVE 2×, live 77 (median 47.5), time 41 (median 76)
- hotspots: 50 file(s) changed in 3+ of the last 6 releases; touched this release: packages/svelte/course/src/course/services/course.svelte.ts, packages/svelte/utils/i18n/src/messages/fr.ts, packages/svelte/utils/i18n/src/messages/es.ts, packages/svelte/utils/i18n/src/messages/de.ts, packages/svelte/utils/i18n/src/messages/it.ts, packages/svelte/utils/i18n/src/messages/ga.ts, packages/svelte/utils/i18n/src/messages/en.ts, packages/svelte/course/src/markdown/services/markdown.svelte.ts, packages/jsr/model/src/utils/markdown-utils.ts, packages/jsr/gen/src/utils/file-utils.ts, packages/jsr/model/src/utils/course-utils.ts, packages/svelte/ui-primitives/src/components/LoContextTreeView.svelte, src/services/community/src/utils/supabase-client.ts, src/services/community/src/services/presence.svelte.ts, src/apps/reader/playwright.config.ts, src/apps/reader/src/app.css, src/apps/catalogue/src/app.css, src/apps/live/src/app.css, src/services/identity/connect/src/services/connect.svelte.ts, src/services/community/src/utils/error-transport.ts, src/course/generator/src/tutors.ts, src/course/creation/src/cli.ts
- ownership: src/services/identity/connect/src/services/connect.svelte.ts (3 authors)
- orphans: 26 diff(s) with no changelog entry (pnpm release:changelog --json); entries not measured (CHANGELOG.md at 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed has no "### v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed" entries under a product section)
- tests: apps/catalogue 443.75, apps/live 443.75, apps/reader 5.24, apps/time 443.75, apps/validator 355.20, packages/jsr-forward 0.33, packages/jsr/course-rules 39.26, packages/jsr/create 2.36, packages/jsr/gen 66.95, packages/jsr/model 35.86, packages/jsr/realtime 25.25, packages/jsr/time 7.24, packages/jsr/tutors 101.00, packages/jsr/types 355.00, packages/npm 145.00, packages/svelte/app-config 177.67, packages/svelte/community 60.60, packages/svelte/connect 9.87, packages/svelte/course 2.84, packages/svelte/data-api 1775.00, packages/svelte/themes 13.18, packages/svelte/ui-components 130.18, packages/svelte/ui-navigators 38.00, packages/svelte/ui-primitives 3.09, packages/svelte/utils 19.52
- reviews: 57 approved, 0 not
- dependencies: no major bump; 1 new direct dependency (@shikijs/transformers)

Not measured: orphan entries (a changelog entry with no diff) (CHANGELOG.md at 1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed has no "### v1a72ad554511cdbc7f681c9c3a11dc0c7dc6e5ed" entries under a product section).

_Contributor lines are for trends and glances, never for reviewing people: a first contribution is a fact and costs nothing on its own. Every deduction, with the PR, the file and the link, is in changes.json._

2026-12-20T17:52:27.283Z — exit code **1**

| step | result | report |
| --- | --- | --- |
| release | FAIL |  |

<details><summary>release: FAIL</summary>

## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.0.0` | `quay.io/tutors-sdk/tutors-reader:sha-1a72ad5` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.0.0` | `quay.io/tutors-sdk/tutors-catalogue:sha-1a72ad5` |
| live | `quay.io/tutors-sdk/tutors-live:18.0.0` | `quay.io/tutors-sdk/tutors-live:sha-1a72ad5` |
| time | `quay.io/tutors-sdk/tutors-time:18.0.0` | `quay.io/tutors-sdk/tutors-time:sha-1a72ad5` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` · rev `0d83a7c25e59` · version `18.0.0` | `sha256:e457afc80a5c60c920cd8ee9aa5e44151f6ec8562a7b8f11cf75f56bf8df087a` · rev `1a72ad554511` · version `sha-1a72ad5` |
| catalogue image | `sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:8c7781e58b0734ce4bbcbaa8580f9b4f3f8833c0cc779126f68addf852c0ee6c` · rev `1a72ad554511` · version `sha-1a72ad5` |
| live image | `sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:4e7f6f318e5d452022064cb00b79348f0cb95371e97fd1b5073c4f01ec04ea06` · rev `1a72ad554511` · version `sha-1a72ad5` |
| time image | `sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:4e1ba89f78d562330e7684d43c558241e4125805b30704914aa5de251e9c0748` · rev `1a72ad554511` · version `sha-1a72ad5` |

- 46 unclaimed diff(s)
- A/A consulted: clean at 2026-12-20T08:31:56.562Z
- In-run A/A (a to a2, 1 run, dom, network, console, headers, axe, focus; 6 journey(s)): clean. Reported, never gates.

### 46 unclaimed differences, 7 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `network` GET {{asset}} requested #× on a, #× on b (1 route: `GET /_app/immutable/chunks/{{hash}}.js`) | 20 | reader, catalogue, live | 20: `catalogue:home`, `live-auth:rule-0589-courses`, `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0584-talk-slide-2` and 14 more | reader:home: GET /_app/immutable/chunks/{{hash}}.js requested 37× on a, 39× on b |
| `sbom` package bumped (4 packages: `login`, `node`, `passwd`, `source-map-js`) | 13 | reader, catalogue, live, time | — | reader: package bumped: login 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |
| `axe` new axe violation on b (2 names: `color-contrast (serious)`, `label-content-name-mismatch (serious)`) | 7 | reader | 5: `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0588-lecturer-locked`, `reader-auth:rule-0588-student-locked-card` | reader-auth:course: new axe violation on b: label-content-name-mismatch (serious) |
| `dom` semantic DOM differs (+# −# lines at line #) | 3 | reader | 3: `reader-auth:rule-0585-preferences-after-reload`, `reader:search`, `reader:search-results` | reader:search: semantic DOM differs (+1 −0 lines at line 39) |
| `network` POST /api/analytics requested #× on a, #× on b | 1 | reader | 1: `reader-auth:rule-0583-profile-menu` | reader-auth:rule-0583-profile-menu: POST /api/analytics requested 2× on a, 1× on b |
| `persistence` RPC record_page_view — # row(s) on a, # on b | 1 | — | — | rule-0583-presence: RPC record_page_view — 2 row(s) on a, 1 on b |
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 1 | reader | 1: `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: 3.92% of pixels differ in 946×150 at (291, 304) (threshold 0.10%) |

Moved together on the same pages, so likely one change each:

- `axe`, `network` on 5 pages (13 differences): `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0588-lecturer-locked`, `reader-auth:rule-0588-student-locked-card`
- `dom`, `network` on 1 page (2 differences): `reader:search`

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0588-content-lock`: Rule 0588 (exercises 0052, 0053, 0054): 7 differences in axe, network
- `rule-0583-presence`: Rule 0583 (exercises 0046, 0064, 0280): 4 differences in axe, network, persistence
- `rule-0582-signed-in-lab`: Rule 0582 (exercises 0011, 0250, 0252, 0260, 0303, 0330): 2 differences in axe, network
- `rule-0584-quiz-notebook-talk`: Rule 0584 (exercises 0047, 0049, 0050): 2 differences in network, screenshot
- `rule-0585-preferences`: Rule 0585 (exercises 0037, 0038, 0039): 2 differences in dom, network
- `rule-0586-private-course`: Rule 0586 (exercises 0011, 0267): 2 differences in network
- `rule-0587-calendar-llm`: Rule 0587 (exercises 0042, 0284): 1 difference in network
- `rule-0589-live`: Rule 0589 (exercises 0330, 0335): 1 difference in network
- `rule-0592-whiteboard`: Rule 0592 (exercises 0275, 0276): 1 difference in network

### Unclaimed differences (46)

| artefact | scope | what changed |
|---|---|---|
| `dom` | `reader:search` | reader:search: semantic DOM differs (+1 −0 lines at line 39) |
| `dom` | `reader:search-results` | reader:search-results: semantic DOM differs (+1 −0 lines at line 39) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −7 lines at line 83) |
| `screenshot` | `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: 3.92% of pixels differ in 946×150 at (291, 304) (threshold 0.10%) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader:home: GET /_app/immutable/chunks/{{hash}}.js requested 37× on a, 39× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader:course: GET /_app/immutable/chunks/{{hash}}.js requested 46× on a, 48× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader:search: GET /_app/immutable/chunks/{{hash}}.js requested 46× on a, 48× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | catalogue:home: GET /_app/immutable/chunks/{{hash}}.js requested 9× on a, 10× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:sign-in: GET /_app/immutable/chunks/{{hash}}.js requested 30× on a, 32× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:course: GET /_app/immutable/chunks/{{hash}}.js requested 46× on a, 48× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reference:course: GET /_app/immutable/chunks/{{hash}}.js requested 49× on a, 53× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reference:note: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 49× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-lecturer-locked: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 83× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-student-hidden: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 83× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-student-locked-card: GET /_app/immutable/chunks/{{hash}}.js requested 47× on a, 51× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | live-auth:rule-0589-courses: GET /_app/immutable/chunks/{{hash}}.js requested 132× on a, 138× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0582-course: GET /_app/immutable/chunks/{{hash}}.js requested 76× on a, 80× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0583-profile-menu: GET /_app/immutable/chunks/{{hash}}.js requested 76× on a, 80× on b |
| `network` | `POST /api/analytics` | reader-auth:rule-0583-profile-menu: POST /api/analytics requested 2× on a, 1× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0584-talk-slide-2: GET /_app/immutable/chunks/{{hash}}.js requested 81× on a, 87× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0585-course-dark: GET /_app/immutable/chunks/{{hash}}.js requested 124× on a, 134× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0586-turned-away: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 83× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0586-turned-away-again: GET /_app/immutable/chunks/{{hash}}.js requested 47× on a, 51× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0587-calendar-assessments: GET /_app/immutable/chunks/{{hash}}.js requested 77× on a, 83× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0592-stroke-saved: GET /_app/immutable/chunks/{{hash}}.js requested 78× on a, 84× on b |
| `axe` | `reader-auth:course` | reader-auth:course: new axe violation on b: label-content-name-mismatch (serious) |
| `axe` | `reader-auth:rule-0588-lecturer-locked` | reader-auth:rule-0588-lecturer-locked: new axe violation on b: color-contrast (serious) |
| `axe` | `reader-auth:rule-0588-lecturer-locked` | reader-auth:rule-0588-lecturer-locked: new axe violation on b: color-contrast (serious) |
| `axe` | `reader-auth:rule-0588-student-locked-card` | reader-auth:rule-0588-student-locked-card: new axe violation on b: color-contrast (serious) |
| `axe` | `reader-auth:rule-0588-student-locked-card` | reader-auth:rule-0588-student-locked-card: new axe violation on b: color-contrast (serious) |
| `axe` | `reader-auth:rule-0582-course` | reader-auth:rule-0582-course: new axe violation on b: label-content-name-mismatch (serious) |
| `axe` | `reader-auth:rule-0583-profile-menu` | reader-auth:rule-0583-profile-menu: new axe violation on b: label-content-name-mismatch (serious) |
| `persistence` | `rule-0583-presence/record_page_view` | rule-0583-presence: RPC record_page_view — 2 row(s) on a, 1 on b |
| `sbom` | `reader/login` | reader: package bumped: login 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |
| `sbom` | `reader/node` | reader: package bumped: node 26.13.1 → 26.15.0 |
| `sbom` | `reader/passwd` | reader: package bumped: passwd 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |
| `sbom` | `reader/source-map-js` | reader: package bumped: source-map-js 1.2.2 → 1.3.0 |
| `sbom` | `catalogue/login` | catalogue: package bumped: login 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |
| `sbom` | `catalogue/node` | catalogue: package bumped: node 26.13.1 → 26.15.0 |
| `sbom` | `catalogue/passwd` | catalogue: package bumped: passwd 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |
| `sbom` | `live/login` | live: package bumped: login 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |
| `sbom` | `live/node` | live: package bumped: node 26.13.1 → 26.15.0 |
| `sbom` | `live/passwd` | live: package bumped: passwd 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |
| `sbom` | `time/login` | time: package bumped: login 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |
| `sbom` | `time/node` | time: package bumped: node 26.13.1 → 26.15.0 |
| `sbom` | `time/passwd` | time: package bumped: passwd 1:4.13+dfsg1-1+deb12u2 → 1:4.13.1+dfsg1-0+deb12u1 |

<details><summary>Detail of 11 difference(s)</summary>

`dom` `reader:search`

```
   - group: Resources
   - status: 8 resources
+  - heading "Search results" [level=2]
   - article:
     - link "Topic 1 topic":
```

`dom` `reader:search-results`

```
   - group: Resources
   - status: 2 resources · “reference material”
+  - heading "Search results" [level=2]
   - article:
     - link "Note 1 note":
```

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

`axe` `reader-auth:course`

```
#dialog\:c12\:trigger
```

`axe` `reader-auth:rule-0588-lecturer-locked`

```
.locked > .resource-body.svelte-1pj271i > .resource-link > .resource-heading.svelte-1pj271i > h3
```

`axe` `reader-auth:rule-0588-lecturer-locked`

```
.locked > .resource-body.svelte-1pj271i > .resource-summary.svelte-1pj271i > p
```

`axe` `reader-auth:rule-0588-student-locked-card`

```
.locked > .resource-body.svelte-1pj271i > .resource-link.svelte-1pj271i > .resource-heading.svelte-1pj271i > h3
```

`axe` `reader-auth:rule-0588-student-locked-card`

```
.locked > .resource-body.svelte-1pj271i > .resource-summary.svelte-1pj271i > p
```

`axe` `reader-auth:rule-0582-course`

```
#dialog\:c12\:trigger
```

`axe` `reader-auth:rule-0583-profile-menu`

```
#dialog\:c12\:trigger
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

### Informing (47; 47 unclaimed): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

| engine | scope | what it found | level | claimed by |
|---|---|---|---|---|
| `image-hardening` | `reader/unrecorded-base` | reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `catalogue/unrecorded-base` | catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `live/unrecorded-base` | live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `time/unrecorded-base` | time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `asset-graph` | `reader` | reader: the asset graph changed: 185 → 191 immutable requests (JS 154 → 160, CSS 31 → 31), 1.0 MB → 1.0 MB; 3 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `catalogue` | catalogue: the asset graph changed: 19 → 20 immutable requests (JS 15 → 16, CSS 4 → 4), 313 KB → 317 KB; 1 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live` | live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 324 KB → 328 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reader-auth` | reader-auth: the asset graph changed: 1253 → 1319 immutable requests (JS 1080 → 1146, CSS 173 → 173), 10.1 MB → 10.1 MB; 13 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reference` | reference: the asset graph changed: 133 → 141 immutable requests (JS 111 → 119, CSS 22 → 22), 1.2 MB → 1.2 MB; 2 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live-auth` | live-auth: the asset graph changed: 190 → 196 immutable requests (JS 160 → 166, CSS 30 → 30), 1.3 MB → 1.3 MB; 1 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `time-auth` | time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 3.6 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /_app/immutable/chunks/{{hash}}.js` | replay:topic-02: GET /_app/immutable/chunks/{{hash}}.js requested 46× on a, 48× on b | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /_app/immutable/chunks/{{hash}}.js` | replay:talk-01: GET /_app/immutable/chunks/{{hash}}.js requested 43× on a, 45× on b | no date set | unclaimed |
| `replay` | `replay:note-01 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 44× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-02: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 44× on b | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET /_app/immutable/chunks/{{hash}}.js` | replay:lab-02-step-03: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 44× on b | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /_app/immutable/chunks/{{hash}}.js` | replay:missing-topic: GET /_app/immutable/chunks/{{hash}}.js requested 46× on a, 48× on b | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (new on b) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Claim hygiene

0 claim(s) cover 0 failing hunk(s): 0 hunk(s) per claim, at most 0 under one claim (flagged above 10).

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 360.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 125 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 107 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 125 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 107 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.2 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 125 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 107 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 324.1 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 125 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 107 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 1.25 ms | 2.15 ms |
| b | 601 | 0 | 0 | 1.22 ms | 2.2 ms |

<details><summary>Informational (148)</summary>

- `axe` reader-auth:course: axe violation fixed on b: label-content-name-mismatch (serious)
- `axe` reader-auth:rule-0588-lecturer-locked: axe violation fixed on b: color-contrast (serious)
- `axe` reader-auth:rule-0588-lecturer-locked: axe violation fixed on b: color-contrast (serious)
- `axe` reader-auth:rule-0588-student-locked-card: axe violation fixed on b: color-contrast (serious)
- `axe` reader-auth:rule-0588-student-locked-card: axe violation fixed on b: color-contrast (serious)
- `axe` reader-auth:rule-0582-course: axe violation fixed on b: label-content-name-mismatch (serious)
- `axe` reader-auth:rule-0583-profile-menu: axe violation fixed on b: label-content-name-mismatch (serious)
- `vulns` reader: CVE-2026-123873 (Low) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143884 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143936 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143937 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143938 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143940 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143941 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143942 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143943 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143946 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143947 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143948 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-143949 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-144275 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-144276 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-144277 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-144283 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-150246 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123873 (Low) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143884 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143936 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143937 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143938 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143940 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143941 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143942 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143943 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143946 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143947 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143948 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-143949 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-144275 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-144276 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-144277 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-144283 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-150246 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123873 (Low) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143884 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143936 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143937 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143938 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143940 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143941 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143942 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143943 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143946 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143947 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143948 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-143949 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-144275 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-144276 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-144277 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-144283 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-150246 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123873 (Low) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143884 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143936 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143937 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143938 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143940 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143941 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143942 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143943 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143946 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143947 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143948 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-143949 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-144275 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-144276 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-144277 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-144283 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-150246 (High) is present on a and gone on b (fixed)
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
- `vuln-ceiling` reader: vuln-ceiling holds on b: 107 advisories scanned, 19 critical or high, none with a fix available
- `vuln-ceiling` catalogue: vuln-ceiling holds on b: 107 advisories scanned, 19 critical or high, none with a fix available
- `vuln-ceiling` live: vuln-ceiling holds on b: 107 advisories scanned, 19 critical or high, none with a fix available
- `vuln-ceiling` time: vuln-ceiling holds on b: 107 advisories scanned, 19 critical or high, none with a fix available
- `asset-graph` reader: the asset graph changed: 185 → 191 immutable requests (JS 154 → 160, CSS 31 → 31), 1.0 MB → 1.0 MB; 3 network and 0 headers difference(s) are this churn
- `asset-graph` catalogue: the asset graph changed: 19 → 20 immutable requests (JS 15 → 16, CSS 4 → 4), 313 KB → 317 KB; 1 network and 0 headers difference(s) are this churn
- `asset-graph` live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 324 KB → 328 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reader-auth: the asset graph changed: 1253 → 1319 immutable requests (JS 1080 → 1146, CSS 173 → 173), 10.1 MB → 10.1 MB; 13 network and 0 headers difference(s) are this churn
- `asset-graph` reference: the asset graph changed: 133 → 141 immutable requests (JS 111 → 119, CSS 22 → 22), 1.2 MB → 1.2 MB; 2 network and 0 headers difference(s) are this churn
- `asset-graph` live-auth: the asset graph changed: 190 → 196 immutable requests (JS 160 → 166, CSS 30 → 30), 1.3 MB → 1.3 MB; 1 network and 0 headers difference(s) are this churn
- `asset-graph` time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 3.6 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn
- `replay` replay:topic-02: GET /_app/immutable/chunks/{{hash}}.js requested 46× on a, 48× on b
- `replay` replay:talk-01: GET /_app/immutable/chunks/{{hash}}.js requested 43× on a, 45× on b
- `replay` replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 44× on b
- `replay` replay:note-02: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 44× on b
- `replay` replay:lab-02-step-03: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 44× on b
- `replay` replay:missing-topic: GET /_app/immutable/chunks/{{hash}}.js requested 46× on a, 48× on b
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
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (new on b)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `headers-policy` catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)

</details>

<sub>harness 1.68.2 (da3d943f34ad, contract 1.68.2) · 2026-12-20T17:52:27.283Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×602, metrics-timing-histograms×32, third-party-requests×7065, persistence-stub-requests×281, oauth-callback-state×110, media-range-status×40, hashed-assets×21689, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>


</details>
