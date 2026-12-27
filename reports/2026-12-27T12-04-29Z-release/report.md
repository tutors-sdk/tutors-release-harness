## Release gate: sha-316d8c3 beside 18.1.0

**Gate: PASS**

#### New since the last forecast

**3 new, 0 gone** in the unclaimed set since the forecast of 2026-12-27T11:11:57.928Z (`sha-7db4ee0`), beside the same baseline `18.1.0`. By artefact: network +2 −0 · screenshot +1 −0.

| artefact | scope | what |
| --- | --- | --- |
| screenshot | reader:home | reader:home: 3.12% of pixels differ in 922×683 at (289, 117) (threshold 0.10%) |
| network | GET /_app/immutable/assets/24.{{hash}}.css | reader:home: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| network | GET /_app/immutable/assets/24.{{hash}}.css | reader:course: request no longer made on b: GET /_app/immutable/assets/24.{{hash}}.css |

#### Causes and the PRs behind them

7 causes, 7 with a PR named. Merged since the forecast of `sha-7db4ee0`: [#751](https://github.com/tutors-sdk/tutors-mono-repo/pull/751). 2 causes are new since then, and only these PRs can have made them. The others are matched by path: the PRs whose files touch what the cause is about, ranked by the direct ones (the app's own source for a page, a Dockerfile for an image) before the indirect (the shared packages, a manifest). A lead to ask, never a verdict.

| cause | differences | PRs |
| --- | --- | --- |
| **new** network: new request on b: GET {{asset}} | 1 | [#751](https://github.com/tutors-sdk/tutors-mono-repo/pull/751) (2 files, 0 direct); not declared: #751's CHANGELOG line says (axe, dom, screenshot) |
| **new** network: request no longer made on b: GET {{asset}} | 1 | [#751](https://github.com/tutors-sdk/tutors-mono-repo/pull/751) (2 files, 0 direct); not declared: #751's CHANGELOG line says (axe, dom, screenshot) |
| dom: semantic DOM differs (+# −# lines at line #) | 8 | [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (27 files, 12 direct), [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) (27 files, 12 direct), [#757](https://github.com/tutors-sdk/tutors-mono-repo/pull/757) (3 files, 2 direct) and 5 more |
| sbom: package bumped | 8 | [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (11 files, 4 direct), [#757](https://github.com/tutors-sdk/tutors-mono-repo/pull/757) (7 files, 4 direct), [#656](https://github.com/tutors-sdk/tutors-mono-repo/pull/656) (2 files, 0 direct) and 2 more |
| screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) | 8 | [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (27 files, 12 direct), [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) (27 files, 12 direct), [#757](https://github.com/tutors-sdk/tutors-mono-repo/pull/757) (3 files, 2 direct) and 5 more |
| focus: keyboard order changed (# stops on a, # on b) | 7 | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) (21 files, 6 direct), [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (19 files, 4 direct), [#757](https://github.com/tutors-sdk/tutors-mono-repo/pull/757) (2 files, 1 direct) and 5 more |
| network: GET {{asset}} requested #× on a, #× on b | 7 | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) (21 files, 6 direct), [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (19 files, 4 direct), [#757](https://github.com/tutors-sdk/tutors-mono-repo/pull/757) (2 files, 1 direct) and 5 more |

**PASS, explained: all 40 differences no claim covers yet are pinned on the PR that made them, declared in its CHANGELOG line (#721: 14, #757: 8, #751: 1) or traced by its code (#721: 14, #751: 2, #757: 1). Nothing is owed on main; the release author pastes the claims when the release is cut. Warning: 3 PRs' hints leave out what its code moved (#721 says (dom, network, persistence, logs); its code also moved focus (7), screenshot (7); #751 says (axe, dom, screenshot); its code also moved network (2); #757 says (sbom); its code also moved dom (1)); fix the title so the release's changelog says so.**

#### Claims owed (7)

One draft claim per cause, its scope narrowed and checked against this forecast's unclaimed differences: together they cover all 40, and 2 would also take differences of another cause. Paste them under `claims:` in `release/claims.yaml` and name the Rule that intends each (`rule: "????"` is refused until you do), or drop `rule` and give the CHANGELOG entry as the reason, or fix the difference and drop its draft. On a forecast this takes the glance's place; the glance stays for release candidates.

```yaml
  # dom: semantic DOM differs (+# −# lines at line #): covers its 8 differences. Name the Rule that intends it, or fix it.
  - artefact: "dom"
    scope: "{reader-auth:rule-0585-preferences-after-reload,time-auth:rule-0590-calendar-byday,time-auth:rule-0590-calendar-byweek,time-auth:rule-0590-medians,time-auth:rule-0591-lab-bylab,time-auth:rule-0591-lab-bystep,time-auth:rule-0591-learning-records,time-auth:rule-0591-student}"
    rule: "????"
    reason: "semantic DOM differs (+# −# lines at line #): 8 differences (reader, time; 8 pages); likely #765, #721, #757"
  # sbom: package bumped: covers its 8 differences. Name the Rule that intends it, or fix it.
  - artefact: "sbom"
    scope: "*/{entities,parse5}"
    rule: "????"
    reason: "package bumped: 8 differences (reader, catalogue, live, time; 2 packages); likely #765, #757, #656"
  # screenshot: #% of pixels differ in #×# at (#, #) (threshold #%): covers its 8 differences. Name the Rule that intends it, or fix it.
  - artefact: "screenshot"
    scope: "{reader:home,time-auth:rule-0590-calendar-byday,time-auth:rule-0590-calendar-byweek,time-auth:rule-0590-medians,time-auth:rule-0591-lab-bylab,time-auth:rule-0591-lab-bystep,time-auth:rule-0591-learning-records,time-auth:rule-0591-student}"
    rule: "????"
    reason: "#% of pixels differ in #×# at (#, #) (threshold #%): 8 differences (reader, time; 8 pages); likely #765, #721, #757"
  # focus: keyboard order changed (# stops on a, # on b): covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "focus"
    scope: "time-auth:rule-{0590-calendar-byday,0590-calendar-byweek,0590-medians,0591-lab-bylab,0591-lab-bystep,0591-learning-records,0591-student}"
    rule: "????"
    reason: "keyboard order changed (# stops on a, # on b): 7 differences (time; 7 pages); likely #721, #765, #757"
  # network: GET {{asset}} requested #× on a, #× on b: covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /_app/immutable/chunks/\\{\\{hash\\}\\}.js"
    rule: "????"
    reason: "GET {{asset}} requested #× on a, #× on b: 7 differences (time; 7 pages; 1 name); likely #721, #765, #757"
  # network: new request on b: GET {{asset}}: covers its 1 difference, and 1 of another cause. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /_app/immutable/assets/24.\\{\\{hash\\}\\}.css"
    rule: "????"
    reason: "new request on b: GET {{asset}}: 1 difference (reader; 1 page; 1 name); likely #751"
  # network: request no longer made on b: GET {{asset}}: covers its 1 difference, and 1 of another cause. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /_app/immutable/assets/24.\\{\\{hash\\}\\}.css"
    rule: "????"
    reason: "request no longer made on b: GET {{asset}}: 1 difference (reader; 1 page; 1 name); likely #751"
```

8 of 8 dimensions measured (weight 100 of 100, renormalised).

| dimension | weight | score | floor | where it lost points |
| --- | --- | --- | --- | --- |
| Claim coverage | 20 | **0** |  | −20 unclaimed: dom /harness-rules/medians: time-auth:rule-0590-medians: semantic DOM differs (+0 −2 lines at line 28); −20 unclaimed: dom /harness-rules/calendar/byweek: time-auth:rule-0590-calendar-byweek: semantic DOM differs (+0 −2 lines at line 28); −20 unclaimed: dom /harness-rules/calendar/byday: time-auth:rule-0590-calendar-byday: semantic DOM differs (+0 −2 lines at line 28); −20 unclaimed: dom /harness-rules/lab/bylab: time-auth:rule-0591-lab-bylab: semantic DOM differs (+0 −2 lines at line 28); −20 unclaimed: dom /harness-rules/lab/bystep: time-auth:rule-0591-lab-bystep: semantic DOM differs (+0 −2 lines at line 28) (and 35 more like it, not counted again: report.html#differences) |
| Noise health | 15 | **80** |  | −5 mask realtime-rest-fallback-warning fired nothing in this run (a mask that never fires is a mask to delete); −5 mask chromium-compute-pressure-policy fired nothing in this run (a mask that never fires is a mask to delete); −5 mask course-media-http2-reset fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-encoding fired nothing in this run (a mask that never fires is a mask to delete) (and 1 more like it, not counted again) |
| Statistical margin | 10 | **100** |  | — |
| Rehearsals | 10 | **100** |  | — |
| Test signal | 15 | **0** | **breached** | −30 mutation score 72.73% on @tutors/i18n, below 80%; −30 mutation score 46.15% on @tutors/themes, below 80%; −30 mutation score 72.5% on @tutors/tutors-cli, below 80%; −30 mutation score 57.08% on @tutors/ui-navigators, below 80%; −30 mutation score 27.85% on @tutors/ui-primitives, below 80% |
| Requirements traceability | 10 | **80** |  | −10 changelog entry "#749 fix(deps): parse5 8.1.1 for CVE-2026-133245 (sbom, vulns)" has no claim; −10 changelog entry "#751 fix(reader): keep locked cards readable and name View Online as drawn (axe, dom, screenshot)" has no claim |
| Change risk | 15 | **34** |  | −10 PR #667, a first contribution, changed 512 production lines in packages/svelte/utils with 21 test lines (0.04): below 0.2; −3 PR #765 touches hotspot src/ui/primitives/src/components/LoContextTreeView.svelte (4 of the last 6 releases); −5 PR #765 moves typescript 6.0.3 → 7.1.2 in the root: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/catalogue: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/live: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/reader: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/time: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/validator: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/platform/app-config: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/platform/i18n: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/ui/themes: a major bump, ground the journeys may not cover; −3 PR #721 touches 6 hotspots src/platform/i18n/src/messages/fr.ts (6 of the last 6 releases), src/platform/i18n/src/messages/es.ts (6 of the last 6 releases), src/platform/i18n/src/messages/de.ts (6 of the last 6 releases) and 3 more; −5 time churn 149 lines, above 2× its median of 44 over the last 6 releases; PR #721 is the largest part (134 lines) |
| Post-deploy history | 5 | **100** |  | — |

_Visual management: never an input to the gate or the exit code. Every deduction names its evidence in confidence.json._

#### Change risk per PR

**Change risk 34 (100 − 66), v18.1.0..316d8c3b075341488bea087e169bbca6869e205b: 3 of 13 PRs carry a finding.**

| PR | title | churn | files | hotspots | tests ÷ production | reviewed | first contribution | points | where the points went |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) | build(deps): make TypeScript 7.1 the only TypeScript (sbom) | 941 | 50 | 1 | 0.67 | yes |  | **−48** | −3 [PR #765 touches hotspot src/ui/primitives/src/components/LoContextTreeView.svelte (4 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-2af12a11e8a8ffd37d9b7566c9f9781018662f8903e7868bd70cb90013353a5e); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in the root: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/catalogue: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/live: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/reader: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/time: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/validator: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/platform/app-config: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/platform/i18n: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/ui/themes: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb) |
| [#667](https://github.com/tutors-sdk/tutors-mono-repo/pull/667) | feat(i18n): add Hindi (hi) locale | 541 | 10 | 0 | 0.04 | yes | yes (a fact) | **−10** | −10 [PR #667, a first contribution, changed 512 production lines in packages/svelte/utils with 21 test lines (0.04): below 0.2](https://github.com/tutors-sdk/tutors-mono-repo/pull/667/files#diff-d293558b6bddc4ad33ea331b00d22519b4de06ddca428343986bb65f8c19c985) |
| [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) | refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs) | 2302 | 72 | 6 | 0.91 | yes |  | **−8** | −3 [PR #721 touches 6 hotspots src/platform/i18n/src/messages/fr.ts (6 of the last 6 releases), src/platform/i18n/src/messages/es.ts (6 of the last 6 releases), src/platform/i18n/src/messages/de.ts (6 of the last 6 releases) and 3 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/721/files#diff-321719a6ddc2f02417d759b6d7e7f703a79e4ac5dd1945186f199dc3a62d8912); −5 [time churn 149 lines, above 2× its median of 44 over the last 6 releases; PR #721 is the largest part (134 lines)](https://github.com/tutors-sdk/tutors-mono-repo/pull/721/files#diff-198e0f2df823704692b83b7024edbe1e48ccbd4f11d09839294cf997441f0fd5) |
| 10 more | no deductions: #742, #749, #757, #656, #744, #740, #769, #773, #753, #751 | 2884 | 113 |  |  |  |  | 0 |  |

- churn: reader 599 (median 868.5), catalogue 9 (median 44), live 12 (median 29), time 149 (median 44) ABOVE 2×
- hotspots: 56 file(s) changed in 3+ of the last 6 releases; touched this release: src/ui/primitives/src/components/LoContextTreeView.svelte, src/platform/i18n/src/messages/fr.ts, src/platform/i18n/src/messages/es.ts, src/platform/i18n/src/messages/de.ts, src/platform/i18n/src/messages/it.ts, src/platform/i18n/src/messages/ga.ts, src/platform/i18n/src/messages/en.ts
- ownership: no file with 3+ authors
- orphans: 0 diff(s) with no changelog entry (pnpm release:changelog --json); entries not measured (CHANGELOG.md at 316d8c3b075341488bea087e169bbca6869e205b has no "### v316d8c3b075341488bea087e169bbca6869e205b" entries under a product section)
- tests: apps/live 21.33, apps/reader 2.02, apps/time 8.22, packages/jsr-forward 10.36, packages/jsr/course-rules 188.17, packages/jsr/create 3.29, packages/jsr/time 351.33, packages/jsr/tutors-cli 43.00, packages/jsr/types 527.00, packages/svelte/app-config 210.80, packages/svelte/course 28.17, packages/svelte/themes 84.50, packages/svelte/ui-components 6.07, packages/svelte/ui-navigators 19.03, packages/svelte/ui-primitives 3.56, packages/svelte/utils 1.74
- reviews: 13 approved, 0 not
- dependencies: typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2; 7 new direct dependencies (@sveltejs/ts-content-mapper, @types/js-yaml, @types/node, amaro, espree, …)

Not measured: orphan entries (a changelog entry with no diff) (CHANGELOG.md at 316d8c3b075341488bea087e169bbca6869e205b has no "### v316d8c3b075341488bea087e169bbca6869e205b" entries under a product section).

_Contributor lines are for trends and glances, never for reviewing people: a first contribution is a fact and costs nothing on its own. Every deduction, with the PR, the file and the link, is in changes.json._

2026-12-27T12:04:29.701Z — exit code **0**

| step | result | report |
| --- | --- | --- |
| release | FAIL |  |

<details><summary>release: FAIL</summary>

## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.1.0` | `quay.io/tutors-sdk/tutors-reader:sha-316d8c3` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.1.0` | `quay.io/tutors-sdk/tutors-catalogue:sha-316d8c3` |
| live | `quay.io/tutors-sdk/tutors-live:18.1.0` | `quay.io/tutors-sdk/tutors-live:sha-316d8c3` |
| time | `quay.io/tutors-sdk/tutors-time:18.1.0` | `quay.io/tutors-sdk/tutors-time:sha-316d8c3` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:dc1a87f887f56ab77ecfb447f9c76d815d71277603123b1dd44d9588e7aa5dd8` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:8a41f57f8e28c19a7412cc1493e182de76b4c48810716f40aab35c4e0e32586d` · rev `316d8c3b0753` · version `sha-316d8c3` |
| catalogue image | `sha256:56d1a1f56e702537bf60a56c97da24e5ea9ef189f4a9193b31ef3dfed7bd6670` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:3e2366863901e082be37d08bb9f028eb842972cf818eb1a1536c14a962a936e5` · rev `316d8c3b0753` · version `sha-316d8c3` |
| live image | `sha256:f6413c95268256a849c7623187b12ad12c99129aa8ebfddf1d11f7b15234ac72` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:4a54822e22d90534d5c903327b1cbb8c756c6879745c58af688fcb381f9c7226` · rev `316d8c3b0753` · version `sha-316d8c3` |
| time image | `sha256:3090d51571fdb05c2c37fae800514a6fbd57c3ed7f07f095e3efeacdd161e8c5` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:8d6af08c4f447b3aff165165a6f8e6ff634724f6e99bc7bfd00365f299880db7` · rev `316d8c3b0753` · version `sha-316d8c3` |

- 40 unclaimed diff(s)
- A/A consulted: clean at 2026-12-27T09:12:52.937Z
- In-run A/A (a to a2, 1 run, dom, network, console, headers, axe, focus; 6 journey(s)): 1 difference(s); 2 of this run's 40 a/b difference(s) also seen a to a2 (noise by measurement). Reported, never gates.
  - `network` `GET /_app/immutable/assets/24.{{hash}}.css`: reader:home: new request on a2: GET /_app/immutable/assets/24.{{hash}}.css

### 40 unclaimed differences, 7 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `dom` semantic DOM differs (+# −# lines at line #) | 8 | reader, time | 8: `reader-auth:rule-0585-preferences-after-reload`, `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep` and 2 more | time-auth:rule-0590-medians: semantic DOM differs (+0 −2 lines at line 28) |
| `sbom` package bumped (2 packages: `entities`, `parse5`) | 8 | reader, catalogue, live, time | — | reader: package bumped: entities 8.1.0 → 9.0.0 |
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 8 | reader, time | 8: `reader:home`, `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep` and 2 more | reader:home: 3.12% of pixels differ in 922×683 at (289, 117) (threshold 0.10%) |
| `focus` keyboard order changed (# stops on a, # on b) | 7 | time | 7: `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep`, `time-auth:rule-0591-learning-records` and 1 more | time-auth:rule-0590-medians: keyboard order changed (12 stops on a, 12 on b) |
| `network` GET {{asset}} requested #× on a, #× on b (1 route: `GET /_app/immutable/chunks/{{hash}}.js`) | 7 | time | 7: `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep`, `time-auth:rule-0591-learning-records` and 1 more | time-auth:rule-0590-medians: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` new request on b: GET {{asset}} (1 route: `GET /_app/immutable/assets/24.{{hash}}.css`) | 1 | reader | 1: `reader:home` | reader:home: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` request no longer made on b: GET {{asset}} (1 route: `GET /_app/immutable/assets/24.{{hash}}.css`) | 1 | reader | 1: `reader:course` | reader:course: request no longer made on b: GET /_app/immutable/assets/24.{{hash}}.css |

Moved together on the same pages, so likely one change each:

- `dom`, `focus`, `network`, `screenshot` on 7 pages (28 differences): `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep`, `time-auth:rule-0591-learning-records` and 1 more
- `network`, `screenshot` on 1 page (2 differences): `reader:home`

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0591-time-labs`: Rule 0591 (exercises 0319): 16 differences in dom, focus, network, screenshot
- `rule-0590-time-calendar`: Rule 0590 (exercises 0319): 12 differences in dom, focus, network, screenshot
- `rule-0585-preferences`: Rule 0585 (exercises 0037, 0038, 0039): 1 difference in dom

### Unclaimed differences (40)

| artefact | scope | what changed |
|---|---|---|
| `dom` | `time-auth:rule-0590-medians` | time-auth:rule-0590-medians: semantic DOM differs (+0 −2 lines at line 28) |
| `dom` | `time-auth:rule-0590-calendar-byweek` | time-auth:rule-0590-calendar-byweek: semantic DOM differs (+0 −2 lines at line 28) |
| `dom` | `time-auth:rule-0590-calendar-byday` | time-auth:rule-0590-calendar-byday: semantic DOM differs (+0 −2 lines at line 28) |
| `dom` | `time-auth:rule-0591-lab-bylab` | time-auth:rule-0591-lab-bylab: semantic DOM differs (+0 −2 lines at line 28) |
| `dom` | `time-auth:rule-0591-lab-bystep` | time-auth:rule-0591-lab-bystep: semantic DOM differs (+0 −2 lines at line 28) |
| `dom` | `time-auth:rule-0591-learning-records` | time-auth:rule-0591-learning-records: semantic DOM differs (+0 −2 lines at line 28) |
| `dom` | `time-auth:rule-0591-student` | time-auth:rule-0591-student: semantic DOM differs (+0 −2 lines at line 28) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −0 lines at line 93) |
| `screenshot` | `reader:home` | reader:home: 3.12% of pixels differ in 922×683 at (289, 117) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0590-medians` | time-auth:rule-0590-medians: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0590-calendar-byweek` | time-auth:rule-0590-calendar-byweek: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0590-calendar-byday` | time-auth:rule-0590-calendar-byday: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0591-lab-bylab` | time-auth:rule-0591-lab-bylab: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0591-lab-bystep` | time-auth:rule-0591-lab-bystep: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0591-learning-records` | time-auth:rule-0591-learning-records: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0591-student` | time-auth:rule-0591-student: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | reader:home: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | reader:course: request no longer made on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0590-medians: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0590-calendar-byweek: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0590-calendar-byday: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0591-lab-bylab: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0591-lab-bystep: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0591-learning-records: GET /_app/immutable/chunks/{{hash}}.js requested 21× on a, 22× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0591-student: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `focus` | `time-auth:rule-0590-medians` | time-auth:rule-0590-medians: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `time-auth:rule-0590-calendar-byweek` | time-auth:rule-0590-calendar-byweek: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `time-auth:rule-0590-calendar-byday` | time-auth:rule-0590-calendar-byday: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `time-auth:rule-0591-lab-bylab` | time-auth:rule-0591-lab-bylab: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `time-auth:rule-0591-lab-bystep` | time-auth:rule-0591-lab-bystep: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `time-auth:rule-0591-learning-records` | time-auth:rule-0591-learning-records: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `time-auth:rule-0591-student` | time-auth:rule-0591-student: keyboard order changed (12 stops on a, 12 on b) |
| `sbom` | `reader/entities` | reader: package bumped: entities 8.1.0 → 9.0.0 |
| `sbom` | `reader/parse5` | reader: package bumped: parse5 8.0.1 → 8.1.1 |
| `sbom` | `catalogue/entities` | catalogue: package bumped: entities 8.1.0 → 9.0.0 |
| `sbom` | `catalogue/parse5` | catalogue: package bumped: parse5 8.0.1 → 8.1.1 |
| `sbom` | `live/entities` | live: package bumped: entities 8.1.0 → 9.0.0 |
| `sbom` | `live/parse5` | live: package bumped: parse5 8.0.1 → 8.1.1 |
| `sbom` | `time/entities` | time: package bumped: entities 8.1.0 → 9.0.0 |
| `sbom` | `time/parse5` | time: package bumped: parse5 8.0.1 → 8.1.1 |

<details><summary>Detail of 23 difference(s)</summary>

`dom` `time-auth:rule-0590-medians`

```
     - link "Learning records":
       - /url: /harness-rules/lab/learning-records
-    - link "Assignments":
-      - /url: /harness-rules/assignments
     - paragraph: Course
     - link "Change course":
```

`dom` `time-auth:rule-0590-calendar-byweek`

```
     - link "Learning records":
       - /url: /harness-rules/lab/learning-records
-    - link "Assignments":
-      - /url: /harness-rules/assignments
     - paragraph: Course
     - link "Change course":
```

`dom` `time-auth:rule-0590-calendar-byday`

```
     - link "Learning records":
       - /url: /harness-rules/lab/learning-records
-    - link "Assignments":
-      - /url: /harness-rules/assignments
     - paragraph: Course
     - link "Change course":
```

`dom` `time-auth:rule-0591-lab-bylab`

```
     - link "Learning records":
       - /url: /harness-rules/lab/learning-records
-    - link "Assignments":
-      - /url: /harness-rules/assignments
     - paragraph: Course
     - link "Change course":
```

`dom` `time-auth:rule-0591-lab-bystep`

```
     - link "Learning records":
       - /url: /harness-rules/lab/learning-records
-    - link "Assignments":
-      - /url: /harness-rules/assignments
     - paragraph: Course
     - link "Change course":
```

`dom` `time-auth:rule-0591-learning-records`

```
     - link "Learning records":
       - /url: /harness-rules/lab/learning-records
-    - link "Assignments":
-      - /url: /harness-rules/assignments
     - paragraph: Course
     - link "Change course":
```

`dom` `time-auth:rule-0591-student`

```
     - link "Learning records":
       - /url: /harness-rules/lab/learning-records
-    - link "Assignments":
-      - /url: /harness-rules/assignments
     - paragraph: Course
     - link "Change course":
```

`dom` `reader-auth:rule-0585-preferences-after-reload`

```
       - option "Español"
       - option "Gaeilge"
+      - option "हिन्दी"
   - button "Start Tour"
\ No newline at end of file
```

`screenshot` `reader:home`

```
diff image: diff/anonymous-student-reads-course-1/reader_home.png
```

`screenshot` `time-auth:rule-0590-medians`

```
diff image: diff/rule-0590-time-calendar-1/time-auth_rule-0590-medians.png
```

`screenshot` `time-auth:rule-0590-calendar-byweek`

```
diff image: diff/rule-0590-time-calendar-1/time-auth_rule-0590-calendar-byweek.png
```

`screenshot` `time-auth:rule-0590-calendar-byday`

```
diff image: diff/rule-0590-time-calendar-1/time-auth_rule-0590-calendar-byday.png
```

`screenshot` `time-auth:rule-0591-lab-bylab`

```
diff image: diff/rule-0591-time-labs-1/time-auth_rule-0591-lab-bylab.png
```

`screenshot` `time-auth:rule-0591-lab-bystep`

```
diff image: diff/rule-0591-time-labs-1/time-auth_rule-0591-lab-bystep.png
```

`screenshot` `time-auth:rule-0591-learning-records`

```
diff image: diff/rule-0591-time-labs-1/time-auth_rule-0591-learning-records.png
```

`screenshot` `time-auth:rule-0591-student`

```
diff image: diff/rule-0591-time-labs-1/time-auth_rule-0591-student.png
```

`focus` `time-auth:rule-0590-medians`

```
 a "Learning records"
-a "Assignments"
\ No newline at end of file
+a "Change course"
\ No newline at end of file
```

`focus` `time-auth:rule-0590-calendar-byweek`

```
 a "Learning records"
-a "Assignments"
\ No newline at end of file
+a "Change course"
\ No newline at end of file
```

`focus` `time-auth:rule-0590-calendar-byday`

```
 a "Learning records"
-a "Assignments"
\ No newline at end of file
+a "Change course"
\ No newline at end of file
```

`focus` `time-auth:rule-0591-lab-bylab`

```
 a "Learning records"
-a "Assignments"
\ No newline at end of file
+a "Change course"
\ No newline at end of file
```

… and 3 more in report.json.

</details>

Claim each one in the release's `claims.yaml` with the Rule or changelog entry that intends it, or fix it.

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | 1 finding (1 on production too) |
| catalogue | 1 finding (1 on production too) | holds | 1 finding (1 on production too) |
| live | 1 finding (1 on production too) | holds | 1 finding (1 on production too) |
| time | 1 finding (1 on production too) | holds | 1 finding (1 on production too) |

### Informing (45; 45 unclaimed): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

| engine | scope | what it found | level | claimed by |
|---|---|---|---|---|
| `image-hardening` | `reader/unrecorded-base` | reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `catalogue/unrecorded-base` | catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `live/unrecorded-base` | live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `time/unrecorded-base` | time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-143945` | reader: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-143945` | catalogue: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-143945` | live: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-143945` | time: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `asset-graph` | `reader` | reader: the asset graph changed: 191 → 191 immutable requests (JS 160 → 160, CSS 31 → 31), 1.0 MB → 1.1 MB; 2 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `catalogue` | catalogue: the asset graph changed: 20 → 20 immutable requests (JS 16 → 16, CSS 4 → 4), 317 KB → 323 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live` | live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 328 KB → 334 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reader-auth` | reader-auth: the asset graph changed: 1319 → 1319 immutable requests (JS 1146 → 1146, CSS 173 → 173), 10.1 MB → 10.2 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reference` | reference: the asset graph changed: 141 → 141 immutable requests (JS 119 → 119, CSS 22 → 22), 1.2 MB → 1.2 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live-auth` | live-auth: the asset graph changed: 196 → 196 immutable requests (JS 166 → 166, CSS 30 → 30), 1.3 MB → 1.3 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `time-auth` | time-auth: the asset graph changed: 248 → 255 immutable requests (JS 214 → 221, CSS 34 → 34), 3.6 MB → 3.7 MB; 7 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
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
| reader | manifest | 9 layers, 360.5 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 360.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 109 advisories, db built 2026-12-27T06:18:46Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 108 advisories, db built 2026-12-27T06:18:46Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 319.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.2 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 109 advisories, db built 2026-12-27T06:18:46Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 108 advisories, db built 2026-12-27T06:18:46Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 319.2 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 109 advisories, db built 2026-12-27T06:18:46Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 108 advisories, db built 2026-12-27T06:18:46Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 324.1 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 324.4 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 109 advisories, db built 2026-12-27T06:18:46Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 108 advisories, db built 2026-12-27T06:18:46Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 600 | 0 | 0 | 1.3 ms | 2.55 ms |
| b | 601 | 0 | 0 | 1.51 ms | 2.68 ms |

<details><summary>Informational (100)</summary>

- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `console` reader:home: console message gone on b
- `axe` reader-auth:course: axe violation fixed on b: label-content-name-mismatch (serious)
- `axe` reader-auth:rule-0588-lecturer-locked: axe violation fixed on b: color-contrast (serious)
- `axe` reader-auth:rule-0588-lecturer-locked: axe violation fixed on b: color-contrast (serious)
- `axe` reader-auth:rule-0588-student-locked-card: axe violation fixed on b: color-contrast (serious)
- `axe` reader-auth:rule-0588-student-locked-card: axe violation fixed on b: color-contrast (serious)
- `axe` reader-auth:rule-0582-course: axe violation fixed on b: label-content-name-mismatch (serious)
- `axe` reader-auth:rule-0583-profile-menu: axe violation fixed on b: label-content-name-mismatch (serious)
- `vulns` reader: GHSA-wp8c-jm64-5g84 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: GHSA-wp8c-jm64-5g84 (High) is present on a and gone on b (fixed)
- `vulns` live: GHSA-wp8c-jm64-5g84 (High) is present on a and gone on b (fixed)
- `vulns` time: GHSA-wp8c-jm64-5g84 (High) is present on a and gone on b (fixed)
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
- `vuln-ceiling` reader: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` live: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` time: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `asset-graph` reader: the asset graph changed: 191 → 191 immutable requests (JS 160 → 160, CSS 31 → 31), 1.0 MB → 1.1 MB; 2 network and 0 headers difference(s) are this churn
- `asset-graph` catalogue: the asset graph changed: 20 → 20 immutable requests (JS 16 → 16, CSS 4 → 4), 317 KB → 323 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 328 KB → 334 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reader-auth: the asset graph changed: 1319 → 1319 immutable requests (JS 1146 → 1146, CSS 173 → 173), 10.1 MB → 10.2 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reference: the asset graph changed: 141 → 141 immutable requests (JS 119 → 119, CSS 22 → 22), 1.2 MB → 1.2 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` live-auth: the asset graph changed: 196 → 196 immutable requests (JS 166 → 166, CSS 30 → 30), 1.3 MB → 1.3 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` time-auth: the asset graph changed: 248 → 255 immutable requests (JS 214 → 221, CSS 34 → 34), 3.6 MB → 3.7 MB; 7 network and 0 headers difference(s) are this churn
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
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `headers-policy` catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)

</details>

<sub>harness 1.69.0 (194002b60968, contract 1.69.0) · 2026-12-27T12:04:29.701Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×596, metrics-timing-histograms×32, third-party-requests×7120, persistence-stub-requests×277, oauth-callback-state×110, media-range-status×43, hashed-assets×22171, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>


</details>
