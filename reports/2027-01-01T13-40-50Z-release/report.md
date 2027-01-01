## Release gate: sha-1cdaa77 beside 18.1.0

**Gate: PASS**

#### New since the last forecast

**13 new, 1 gone** in the unclaimed set since the forecast of 2027-01-01T10:43:37.951Z (`sha-0d4e5cb`), beside the same baseline `18.1.0`. By artefact: console +0 −1 · network +13 −0.

| artefact | scope | what |
| --- | --- | --- |
| network | GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS1B.woff2 | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS1B.woff2 |
| network | GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg3.woff2 | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg3.woff2 |
| network | GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff2 | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff2 |
| network | GET /whiteboard-lib/chunks/directory-open-01563666-D4xXyWb_.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/directory-open-01563666-D4xXyWb_.js |
| network | GET /whiteboard-lib/chunks/en-B4ZKOASM-ChUJlyYI.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/en-B4ZKOASM-ChUJlyYI.js |
| network | GET /whiteboard-lib/chunks/file-open-7c801643-DZtJT5zp.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/file-open-7c801643-DZtJT5zp.js |
| network | GET /whiteboard-lib/chunks/file-save-3189631c-CO9S4HFW.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/file-save-3189631c-CO9S4HFW.js |
| network | GET /whiteboard-lib/chunks/prod--upHnhB8.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/prod--upHnhB8.js |
| network | GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js |
| network | GET /whiteboard-lib/chunks/roundRect-D01gJrlt.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/roundRect-D01gJrlt.js |
| network | GET /whiteboard-lib/editor.css | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/editor.css |
| network | GET /whiteboard-lib/editor.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/editor.js |
| network | GET /whiteboard-lib/viewer.js | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/viewer.js |

Gone since then: console `reference:note`: reference:note: new console message on b.

#### Causes and the PRs behind them

18 causes, 18 with a PR named, 13 declared in that PR's CHANGELOG line (claimed from it when the release is cut, nothing owed on main). Merged since the forecast of `sha-0d4e5cb`: [#798](https://github.com/tutors-sdk/tutors-mono-repo/pull/798), [#826](https://github.com/tutors-sdk/tutors-mono-repo/pull/826), [#822](https://github.com/tutors-sdk/tutors-mono-repo/pull/822), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820), [#824](https://github.com/tutors-sdk/tutors-mono-repo/pull/824), [#830](https://github.com/tutors-sdk/tutors-mono-repo/pull/830), [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828). 13 causes are new since then, and only these PRs can have made them. The others are matched by path: the PRs whose files touch what the cause is about, ranked by the direct ones (the app's own source for a page, a Dockerfile for an image) before the indirect (the shared packages, a manifest). A lead to ask, never a verdict.

| cause | differences | PRs |
| --- | --- | --- |
| **new** network: new request on b: GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS#B.woff# | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg#.woff# | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff# | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/chunks/directory-open-#-D#xXyWb_.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/chunks/en-B#ZKOASM-ChUJlyYI.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/chunks/file-open-#c#-DZtJT#zp.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/chunks/file-save-#c-CO#S#HFW.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/chunks/prod--upHnhB#.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/chunks/roundRect-D#gJrlt.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/editor.css | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/editor.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| **new** network: new request on b: GET /whiteboard-lib/viewer.js | 1 | [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files), [#828](https://github.com/tutors-sdk/tutors-mono-repo/pull/828) (5 files), [#820](https://github.com/tutors-sdk/tutors-mono-repo/pull/820) (4 files) and 4 more; declared by #836 (network, sbom) |
| dom: semantic DOM differs (+# −# lines at line #) | 8 | [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (27 files, 12 direct), [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) (27 files, 12 direct), [#836](https://github.com/tutors-sdk/tutors-mono-repo/pull/836) (8 files) and 21 more |
| sbom: package bumped | 8 | [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (11 files, 4 direct), [#757](https://github.com/tutors-sdk/tutors-mono-repo/pull/757) (7 files, 4 direct), [#777](https://github.com/tutors-sdk/tutors-mono-repo/pull/777) (7 files, 4 direct) and 10 more |
| focus: keyboard order changed (# stops on a, # on b) | 7 | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) (21 files, 6 direct), [#777](https://github.com/tutors-sdk/tutors-mono-repo/pull/777) (9 files, 5 direct), [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (19 files, 4 direct) and 16 more |
| network: GET {{asset}} requested #× on a, #× on b | 7 | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) (21 files, 6 direct), [#777](https://github.com/tutors-sdk/tutors-mono-repo/pull/777) (9 files, 5 direct), [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (19 files, 4 direct) and 16 more |
| screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) | 7 | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) (21 files, 6 direct), [#777](https://github.com/tutors-sdk/tutors-mono-repo/pull/777) (9 files, 5 direct), [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) (19 files, 4 direct) and 16 more |

**PASS, explained: all 50 differences no claim covers yet are traced to the PR that made them, declared in its CHANGELOG line (#721: 14, #836: 13, #757: 8) or traced by its code (#721: 14, #757: 1). Nothing is owed on main: release-please.yml writes these claims onto the release pull request. Warning: 2 PRs' hints leave out what its code moved (#721 says (dom, network, persistence, logs); its code also moved focus (7), screenshot (7); #757 says (sbom); its code also moved dom (1)); fix the title so the release's changelog says so.**

#### Claims owed (5, and 13 declared)

13 of the 18 drafts are declared in a PR's CHANGELOG line (#836) and carry that line as the reason: nothing is owed on main, and release-please.yml writes them onto the release pull request. 5 are owed. One draft claim per cause, its scope narrowed and checked against this forecast's unclaimed differences: together they cover all 50, and none takes another cause's. Paste them under `claims:` in `release/claims.yaml` and name the Rule that intends each (`rule: "????"` is refused until you do), or drop `rule` and give the CHANGELOG entry as the reason, or fix the difference and drop its draft. On a forecast this takes the glance's place; the glance stays for release candidates.

```yaml
  # dom: semantic DOM differs (+# −# lines at line #): covers its 8 differences. Name the Rule that intends it, or fix it.
  - artefact: "dom"
    scope: "{reader-auth:rule-0585-preferences-after-reload,time-auth:rule-0590-calendar-byday,time-auth:rule-0590-calendar-byweek,time-auth:rule-0590-medians,time-auth:rule-0591-lab-bylab,time-auth:rule-0591-lab-bystep,time-auth:rule-0591-learning-records,time-auth:rule-0591-student}"
    rule: "????"
    reason: "semantic DOM differs (+# −# lines at line #): 8 differences (reader, time; 8 pages); likely #765, #721, #836"
  # sbom: package bumped: covers its 8 differences. Name the Rule that intends it, or fix it.
  - artefact: "sbom"
    scope: "*/{entities,parse5}"
    rule: "????"
    reason: "package bumped: 8 differences (reader, catalogue, live, time; 2 packages); likely #765, #757, #777"
  # focus: keyboard order changed (# stops on a, # on b): covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "focus"
    scope: "time-auth:rule-{0590-calendar-byday,0590-calendar-byweek,0590-medians,0591-lab-bylab,0591-lab-bystep,0591-learning-records,0591-student}"
    rule: "????"
    reason: "keyboard order changed (# stops on a, # on b): 7 differences (time; 7 pages); likely #721, #777, #765"
  # network: GET {{asset}} requested #× on a, #× on b: covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /_app/immutable/chunks/\\{\\{hash\\}\\}.js"
    rule: "????"
    reason: "GET {{asset}} requested #× on a, #× on b: 7 differences (time; 7 pages; 1 name); likely #721, #777, #765"
  # screenshot: #% of pixels differ in #×# at (#, #) (threshold #%): covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "screenshot"
    scope: "time-auth:rule-{0590-calendar-byday,0590-calendar-byweek,0590-medians,0591-lab-bylab,0591-lab-bystep,0591-learning-records,0591-student}"
    rule: "????"
    reason: "#% of pixels differ in #×# at (#, #) (threshold #%): 7 differences (time; 7 pages); likely #721, #777, #765"
  # network: new request on b: GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS#B.woff#: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS1B.woff2"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg#.woff#: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg3.woff2"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff#: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff2"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/chunks/directory-open-#-D#xXyWb_.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/chunks/directory-open-01563666-D4xXyWb_.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/chunks/en-B#ZKOASM-ChUJlyYI.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/chunks/en-B4ZKOASM-ChUJlyYI.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/chunks/file-open-#c#-DZtJT#zp.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/chunks/file-open-7c801643-DZtJT5zp.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/chunks/file-save-#c-CO#S#HFW.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/chunks/file-save-3189631c-CO9S4HFW.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/chunks/prod--upHnhB#.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/chunks/prod--upHnhB8.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/chunks/roundRect-D#gJrlt.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/chunks/roundRect-D01gJrlt.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/editor.css: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/editor.css"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/editor.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/editor.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
  # network: new request on b: GET /whiteboard-lib/viewer.js: covers its 1 difference. Declared by #836 in its CHANGELOG line: ready to paste when the release is cut.
  - artefact: "network"
    scope: "GET /whiteboard-lib/viewer.js"
    reason: "CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836)"
```

8 of 8 dimensions measured (weight 100 of 100, renormalised).

| dimension | weight | score | floor | where it lost points |
| --- | --- | --- | --- | --- |
| Claim coverage | 20 | **0** |  | −20 unclaimed: dom /harness-rules/medians: time-auth:rule-0590-medians: semantic DOM differs (+0 −2 lines at line 28); −20 unclaimed: dom /harness-rules/calendar/byweek: time-auth:rule-0590-calendar-byweek: semantic DOM differs (+0 −2 lines at line 28); −20 unclaimed: dom /harness-rules/calendar/byday: time-auth:rule-0590-calendar-byday: semantic DOM differs (+0 −2 lines at line 28); −20 unclaimed: dom /harness-rules/lab/bylab: time-auth:rule-0591-lab-bylab: semantic DOM differs (+0 −2 lines at line 28); −20 unclaimed: dom /harness-rules/lab/bystep: time-auth:rule-0591-lab-bystep: semantic DOM differs (+0 −2 lines at line 28) (and 45 more like it, not counted again: report.html#differences) |
| Noise health | 15 | **80** |  | −5 mask realtime-rest-fallback-warning fired nothing in this run (a mask that never fires is a mask to delete); −5 mask chromium-compute-pressure-policy fired nothing in this run (a mask that never fires is a mask to delete); −5 mask course-media-http2-reset fired nothing in this run (a mask that never fires is a mask to delete); −5 mask csp-inline-script-hash fired nothing in this run (a mask that never fires is a mask to delete) (and 2 more like it, not counted again) |
| Statistical margin | 10 | **100** |  | — |
| Rehearsals | 10 | **100** |  | — |
| Test signal | 15 | **10** |  | −30 mutation score 72.73% on @tutors/i18n, below 80%; −30 mutation score 64.15% on @tutors/themes, below 80%; −30 mutation score 72.5% on @tutors/tutors-cli, below 80% |
| Requirements traceability | 10 | **0** |  | −10 changelog entry "#749 fix(deps): parse5 8.1.1 for CVE-2026-133245 (sbom, vulns)" has no claim; −10 changelog entry "#751 fix(reader): keep locked cards readable and name View Online as drawn (axe, dom, screenshot)" has no claim; −10 changelog entry "#802 fix(deps): better-auth, es-toolkit and postcss-selector-parser for three advisories (sbom, vulns)" has no claim; −10 changelog entry "#799 fix(reader): open a lab that is only a PDF (dom)" has no claim; −10 changelog entry "#808 fix(cli): hold marpit below 3.2.4 so tutors builds when installed from npm (sbom)" has no claim; −10 changelog entry "#806 fix(deps): minimatch 11.0.30 for GHSA-p9q2-3w37-w9wr (sbom, vulns)" has no claim; −10 changelog entry "#818 fix(deps): ws 8.23.4, js-yaml 4.3.3 and 3.15.3 for five advisories (sbom, vulns)" has no claim; −10 changelog entry "#798 fix(reader): build and open a course that has no properties.yaml (dom)" has no claim; −10 changelog entry "#822 fix(reader): [security] give a course's time data only to people its whitelist admits (network)" has no claim; −10 changelog entry "#820 fix(reader): [security] cap how much of a course the server reads (network)" has no claim; −10 changelog entry "#830 fix(metrics): [security] close /metrics when no token is set (network)" has no claim; −10 changelog entry "#836 fix(reader): [security] serve the whiteboard's scripts from the reader (network, sbom)" has no claim; −10 changelog entry "#828 fix(reader): [security] limit analytics, whiteboard saves and course visits by the minute (network)" has no claim |
| Change risk | 15 | **0** | **breached** | −10 PR #667, a first contribution, changed 512 production lines in packages/svelte/utils with 21 test lines (0.04): below 0.2; −3 PR #765 touches hotspot src/ui/primitives/src/components/LoContextTreeView.svelte (4 of the last 6 releases); −5 PR #765 moves typescript 6.0.3 → 7.1.2 in the root: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/catalogue: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/live: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/reader: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/time: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/validator: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/platform/app-config: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/platform/i18n: a major bump, ground the journeys may not cover; −5 PR #765 moves typescript 6.0.3 → 7.1.2 in src/ui/themes: a major bump, ground the journeys may not cover; −3 PR #721 touches 6 hotspots src/platform/i18n/src/messages/fr.ts (6 of the last 6 releases), src/platform/i18n/src/messages/es.ts (6 of the last 6 releases), src/platform/i18n/src/messages/de.ts (6 of the last 6 releases) and 3 more; −5 time churn 168 lines, above 2× its median of 44 over the last 6 releases; PR #721 is the largest part (134 lines); −3 PR #763 touches hotspot src/ui/themes/src/services/themes.svelte.ts (3 of the last 6 releases); −3 PR #775 touches hotspot src/course/generator/src/services/course-builder.ts (3 of the last 6 releases); −3 PR #777 touches hotspot src/services/identity/connect/src/services/connect.svelte.ts (3 of the last 6 releases); floor PR #802 was merged with no approving review; −10 PR #808 changed 12 production lines in packages/npm with 0 test lines (0.00): below 0.2; −3 PR #789 touches 5 hotspots src/platform/i18n/src/messages/fr.ts (6 of the last 6 releases), src/platform/i18n/src/messages/es.ts (6 of the last 6 releases), src/platform/i18n/src/messages/de.ts (6 of the last 6 releases) and 2 more; −5 src/platform/i18n/src/messages/hi.ts had 3 authors this release (PR #667, PR #721, PR #789): no one holds the whole picture; −3 PR #792 touches hotspot src/apps/reader/src/routes/api/courses/[courseid]/enrollment/+server.ts (3 of the last 6 releases); −3 PR #798 touches 2 hotspots src/course/model/src/utils/course-utils.ts (4 of the last 6 releases), src/course/generator/src/utils/llms.ts (3 of the last 6 releases); −3 PR #826 touches 2 hotspots src/services/course/src/course/services/lo-tree.ts (4 of the last 6 releases), src/course/model/src/utils/course-utils.ts (4 of the last 6 releases) |
| Post-deploy history | 5 | **100** |  | — |

_Visual management: never an input to the gate or the exit code. Every deduction names its evidence in confidence.json._

#### Change risk per PR

**Change risk 0 (100 − 102), v18.1.0..1cdaa77f322bb95da7a92b03671df8b19a51edf9: 12 of 42 PRs carry a finding; floor breached (caps the RCS at 74).**

| PR | title | churn | files | hotspots | tests ÷ production | reviewed | first contribution | points | where the points went |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [#765](https://github.com/tutors-sdk/tutors-mono-repo/pull/765) | build(deps): make TypeScript 7.1 the only TypeScript (sbom) | 941 | 50 | 1 | 0.67 | yes |  | **−48** | −3 [PR #765 touches hotspot src/ui/primitives/src/components/LoContextTreeView.svelte (4 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-2af12a11e8a8ffd37d9b7566c9f9781018662f8903e7868bd70cb90013353a5e); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in the root: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/catalogue: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/live: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/reader: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/time: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/apps/validator: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/platform/app-config: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/platform/i18n: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb); −5 [PR #765 moves typescript 6.0.3 → 7.1.2 in src/ui/themes: a major bump, ground the journeys may not cover](https://github.com/tutors-sdk/tutors-mono-repo/pull/765/files#diff-32824c984905bb02bc7ffcef96a77addd1f1602cff71a11fbbfdd7f53ee026bb) |
| [#667](https://github.com/tutors-sdk/tutors-mono-repo/pull/667) | feat(i18n): add Hindi (hi) locale | 541 | 10 | 0 | 0.04 | yes | yes (a fact) | **−10** | −10 [PR #667, a first contribution, changed 512 production lines in packages/svelte/utils with 21 test lines (0.04): below 0.2](https://github.com/tutors-sdk/tutors-mono-repo/pull/667/files#diff-d293558b6bddc4ad33ea331b00d22519b4de06ddca428343986bb65f8c19c985) |
| [#808](https://github.com/tutors-sdk/tutors-mono-repo/pull/808) | fix(cli): hold marpit below 3.2.4 so tutors builds when installed from npm (sbom) | 18 | 5 | 0 | 0.00 | yes |  | **−10** | −10 [PR #808 changed 12 production lines in packages/npm with 0 test lines (0.00): below 0.2](https://github.com/tutors-sdk/tutors-mono-repo/pull/808/files#diff-70f928f8f6e113feae6386432a825059e3cdc9ebefc5aa0fbd5adc49efe0ad48) |
| [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) | refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs) | 2302 | 72 | 6 | 0.91 | yes |  | **−8** | −3 [PR #721 touches 6 hotspots src/platform/i18n/src/messages/fr.ts (6 of the last 6 releases), src/platform/i18n/src/messages/es.ts (6 of the last 6 releases), src/platform/i18n/src/messages/de.ts (6 of the last 6 releases) and 3 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/721/files#diff-321719a6ddc2f02417d759b6d7e7f703a79e4ac5dd1945186f199dc3a62d8912); −5 [time churn 168 lines, above 2× its median of 44 over the last 6 releases; PR #721 is the largest part (134 lines)](https://github.com/tutors-sdk/tutors-mono-repo/pull/721/files#diff-198e0f2df823704692b83b7024edbe1e48ccbd4f11d09839294cf997441f0fd5) |
| [#789](https://github.com/tutors-sdk/tutors-mono-repo/pull/789) | refactor(i18n): type every translation against the English messages (none) | 35 | 10 | 5 | 0.21 | yes |  | **−8** | −3 [PR #789 touches 5 hotspots src/platform/i18n/src/messages/fr.ts (6 of the last 6 releases), src/platform/i18n/src/messages/es.ts (6 of the last 6 releases), src/platform/i18n/src/messages/de.ts (6 of the last 6 releases) and 2 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/789/files#diff-321719a6ddc2f02417d759b6d7e7f703a79e4ac5dd1945186f199dc3a62d8912); −5 [src/platform/i18n/src/messages/hi.ts had 3 authors this release (PR #667, PR #721, PR #789): no one holds the whole picture](https://github.com/tutors-sdk/tutors-mono-repo/pull/789/files#diff-d293558b6bddc4ad33ea331b00d22519b4de06ddca428343986bb65f8c19c985) |
| [#763](https://github.com/tutors-sdk/tutors-mono-repo/pull/763) | refactor(themes): test what the themes service does and drop its unused forced theme (none) | 126 | 5 | 1 | 5.58 | yes |  | **−3** | −3 [PR #763 touches hotspot src/ui/themes/src/services/themes.svelte.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/763/files#diff-5737edffc602e20e8debeb2330664cf759dff9703579bc5234b04e5cfd2fb434) |
| [#775](https://github.com/tutors-sdk/tutors-mono-repo/pull/775) | chore(typecheck): check the libraries under src/ and tests/ with tsc (sbom) | 364 | 55 | 1 | 50.17 | yes |  | **−3** | −3 [PR #775 touches hotspot src/course/generator/src/services/course-builder.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/775/files#diff-220d76da8259f80951228cf1dd352107818d4a88322340a32eb55de1739a0654) |
| [#777](https://github.com/tutors-sdk/tutors-mono-repo/pull/777) | chore(lint): lint with types through oxlint-tsgolint (sbom) | 418 | 70 | 1 | 3.02 | yes |  | **−3** | −3 [PR #777 touches hotspot src/services/identity/connect/src/services/connect.svelte.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/777/files#diff-f40f078b3f7d1a96e68075870b26c9525fc80cf0cc7e92335362d5ff3280ff4c) |
| [#792](https://github.com/tutors-sdk/tutors-mono-repo/pull/792) | refactor(reader): build the server's database client in one module (none) | 152 | 18 | 1 | 2.94 | yes |  | **−3** | −3 [PR #792 touches hotspot src/apps/reader/src/routes/api/courses/[courseid]/enrollment/+server.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/792/files#diff-3269bedd44ae0d9e3fc70cf6ab376c33996c4aad12802a6cc532d70140429961) |
| [#798](https://github.com/tutors-sdk/tutors-mono-repo/pull/798) | fix(reader): build and open a course that has no properties.yaml (dom) | 46 | 5 | 2 | 0.61 | yes |  | **−3** | −3 [PR #798 touches 2 hotspots src/course/model/src/utils/course-utils.ts (4 of the last 6 releases), src/course/generator/src/utils/llms.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/798/files#diff-e2b5e5ccdf04811785f6886a7ba2028b71daa553c7f2f7e0746546e8c9ca80d3) |
| [#826](https://github.com/tutors-sdk/tutors-mono-repo/pull/826) | fix(reader): [security] keep a course's links from running code (html, dom) | 196 | 17 | 2 | 2.62 | yes |  | **−3** | −3 [PR #826 touches 2 hotspots src/services/course/src/course/services/lo-tree.ts (4 of the last 6 releases), src/course/model/src/utils/course-utils.ts (4 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/826/files#diff-037862e1f83babf02e3d936f60b03ef1e3f0e6daa7348b8aa23e6cecd983166e) |
| [#802](https://github.com/tutors-sdk/tutors-mono-repo/pull/802) | fix(deps): better-auth, es-toolkit and postcss-selector-parser for three advisories (sbom, vulns) | 209 | 3 | 0 | no production lines | **no** |  | **floor** | floor [PR #802 was merged with no approving review](https://github.com/tutors-sdk/tutors-mono-repo/pull/802) |
| 30 more | no deductions: #742, #749, #757, #656, #744, #740, #769, #773, #753, #751, #759, #761, #704, #799, #790, #791, #806, #810, #787, #788, #812, #818, #816, #815, #822, #820, #824, #830, #836, #828 | 6216 | 246 |  |  |  |  | 0 |  |

- churn: reader 866 (median 868.5), catalogue 14 (median 44), live 17 (median 29), time 168 (median 44) ABOVE 2×
- hotspots: 56 file(s) changed in 3+ of the last 6 releases; touched this release: src/ui/primitives/src/components/LoContextTreeView.svelte, src/platform/i18n/src/messages/fr.ts, src/platform/i18n/src/messages/es.ts, src/platform/i18n/src/messages/de.ts, src/platform/i18n/src/messages/it.ts, src/platform/i18n/src/messages/ga.ts, src/platform/i18n/src/messages/en.ts, src/ui/themes/src/services/themes.svelte.ts, src/course/generator/src/services/course-builder.ts, src/services/identity/connect/src/services/connect.svelte.ts, src/apps/reader/src/routes/api/courses/[courseid]/enrollment/+server.ts, src/course/model/src/utils/course-utils.ts, src/course/generator/src/utils/llms.ts, src/services/course/src/course/services/lo-tree.ts
- ownership: src/platform/i18n/src/messages/hi.ts (3 authors)
- orphans: 0 diff(s) with no changelog entry (pnpm release:changelog --json); entries not measured (CHANGELOG.md at 1cdaa77f322bb95da7a92b03671df8b19a51edf9 has no "### v1cdaa77f322bb95da7a92b03671df8b19a51edf9" entries under a product section)
- tests: apps/catalogue 27.00, apps/live 23.60, apps/reader 2.15, apps/time 8.61, apps/validator 27.00, packages/jsr-forward 10.36, packages/jsr/course-rules 188.17, packages/jsr/create 3.29, packages/jsr/gen 39.75, packages/jsr/model 2.78, packages/jsr/time 351.33, packages/jsr/tutors-cli 43.00, packages/jsr/types 527.00, packages/npm 0.00 LOW, packages/svelte/app-config 210.80, packages/svelte/community 68.50, packages/svelte/connect 4.57, packages/svelte/course 31.70, packages/svelte/themes 13.10, packages/svelte/ui-components 8.50, packages/svelte/ui-navigators 19.03, packages/svelte/ui-primitives 5.71, packages/svelte/utils 1.72
- reviews: 41 approved, 1 not
- dependencies: typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2, typescript 6.0.3 → 7.1.2; 13 new direct dependencies (@excalidraw/excalidraw, @marp-team/marpit, @sveltejs/ts-content-mapper, @types/archiver, @types/js-yaml, …)

Not measured: orphan entries (a changelog entry with no diff) (CHANGELOG.md at 1cdaa77f322bb95da7a92b03671df8b19a51edf9 has no "### v1cdaa77f322bb95da7a92b03671df8b19a51edf9" entries under a product section).

_Contributor lines are for trends and glances, never for reviewing people: a first contribution is a fact and costs nothing on its own. Every deduction, with the PR, the file and the link, is in changes.json._

2027-01-01T13:40:50.030Z — exit code **0**

| step | result | report |
| --- | --- | --- |
| release | FAIL |  |

<details><summary>release: FAIL</summary>

## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.1.0` | `quay.io/tutors-sdk/tutors-reader:sha-1cdaa77` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.1.0` | `quay.io/tutors-sdk/tutors-catalogue:sha-1cdaa77` |
| live | `quay.io/tutors-sdk/tutors-live:18.1.0` | `quay.io/tutors-sdk/tutors-live:sha-1cdaa77` |
| time | `quay.io/tutors-sdk/tutors-time:18.1.0` | `quay.io/tutors-sdk/tutors-time:sha-1cdaa77` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:dc1a87f887f56ab77ecfb447f9c76d815d71277603123b1dd44d9588e7aa5dd8` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:a289984a95e666e2b744256fcb901e1179ac324af29c192808277c508a9618b3` · rev `1cdaa77f322b` · version `sha-1cdaa77` |
| catalogue image | `sha256:56d1a1f56e702537bf60a56c97da24e5ea9ef189f4a9193b31ef3dfed7bd6670` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:0ca91d1661718fd108a7d764d0c77c6fe9d70d60e233662b7f199240b10b517d` · rev `1cdaa77f322b` · version `sha-1cdaa77` |
| live image | `sha256:f6413c95268256a849c7623187b12ad12c99129aa8ebfddf1d11f7b15234ac72` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:5b3b1a2f038e44679ebf606de5850eadae65b06484a03018dc444b6c35d9cfb2` · rev `1cdaa77f322b` · version `sha-1cdaa77` |
| time image | `sha256:3090d51571fdb05c2c37fae800514a6fbd57c3ed7f07f095e3efeacdd161e8c5` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:950eca3b20a2e9dd2637a29b122e379bea892868e571c0b583633708f4459cd5` · rev `1cdaa77f322b` · version `sha-1cdaa77` |

- 50 unclaimed diff(s)
- A/A consulted: clean at 2027-01-01T10:12:29.791Z
- In-run A/A (a to a2, 1 run, dom, network, console, headers, axe, focus; 6 journey(s)): clean. Reported, never gates.

### 50 unclaimed differences, 18 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `dom` semantic DOM differs (+# −# lines at line #) | 8 | reader, time | 8: `reader-auth:rule-0585-preferences-after-reload`, `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep` and 2 more | time-auth:rule-0590-medians: semantic DOM differs (+0 −2 lines at line 28) |
| `sbom` package bumped (2 packages: `entities`, `parse5`) | 8 | reader, catalogue, live, time | — | reader: package bumped: entities 8.1.0 → 9.0.0 |
| `focus` keyboard order changed (# stops on a, # on b) | 7 | time | 7: `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep`, `time-auth:rule-0591-learning-records` and 1 more | time-auth:rule-0590-medians: keyboard order changed (12 stops on a, 12 on b) |
| `network` GET {{asset}} requested #× on a, #× on b (1 route: `GET /_app/immutable/chunks/{{hash}}.js`) | 7 | time | 7: `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep`, `time-auth:rule-0591-learning-records` and 1 more | time-auth:rule-0590-medians: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 7 | time | 7: `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep`, `time-auth:rule-0591-learning-records` and 1 more | time-auth:rule-0590-medians: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `network` new request on b: GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS#B.woff# | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS1B.woff2 |
| `network` new request on b: GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg#.woff# | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg3.woff2 |
| `network` new request on b: GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff# | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff2 |
| `network` new request on b: GET /whiteboard-lib/chunks/directory-open-#-D#xXyWb_.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/directory-open-01563666-D4xXyWb_.js |
| `network` new request on b: GET /whiteboard-lib/chunks/en-B#ZKOASM-ChUJlyYI.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/en-B4ZKOASM-ChUJlyYI.js |
| `network` new request on b: GET /whiteboard-lib/chunks/file-open-#c#-DZtJT#zp.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/file-open-7c801643-DZtJT5zp.js |
| `network` new request on b: GET /whiteboard-lib/chunks/file-save-#c-CO#S#HFW.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/file-save-3189631c-CO9S4HFW.js |
| `network` new request on b: GET /whiteboard-lib/chunks/prod--upHnhB#.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/prod--upHnhB8.js |
| `network` new request on b: GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js |
| `network` new request on b: GET /whiteboard-lib/chunks/roundRect-D#gJrlt.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/roundRect-D01gJrlt.js |
| `network` new request on b: GET /whiteboard-lib/editor.css | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/editor.css |
| `network` new request on b: GET /whiteboard-lib/editor.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/editor.js |
| `network` new request on b: GET /whiteboard-lib/viewer.js | 1 | reader | 1: `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/viewer.js |

Moved together on the same pages, so likely one change each:

- `dom`, `focus`, `network`, `screenshot` on 7 pages (28 differences): `time-auth:rule-0590-calendar-byday`, `time-auth:rule-0590-calendar-byweek`, `time-auth:rule-0590-medians`, `time-auth:rule-0591-lab-bylab`, `time-auth:rule-0591-lab-bystep`, `time-auth:rule-0591-learning-records` and 1 more

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0591-time-labs`: Rule 0591 (exercises 0319): 16 differences in dom, focus, network, screenshot
- `rule-0592-whiteboard`: Rule 0592 (exercises 0275, 0276): 13 differences in network
- `rule-0590-time-calendar`: Rule 0590 (exercises 0319): 12 differences in dom, focus, network, screenshot
- `rule-0585-preferences`: Rule 0585 (exercises 0037, 0038, 0039): 1 difference in dom

### Unclaimed differences (50)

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
| `screenshot` | `time-auth:rule-0590-medians` | time-auth:rule-0590-medians: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0590-calendar-byweek` | time-auth:rule-0590-calendar-byweek: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0590-calendar-byday` | time-auth:rule-0590-calendar-byday: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0591-lab-bylab` | time-auth:rule-0591-lab-bylab: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0591-lab-bystep` | time-auth:rule-0591-lab-bystep: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0591-learning-records` | time-auth:rule-0591-learning-records: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `screenshot` | `time-auth:rule-0591-student` | time-auth:rule-0591-student: 0.17% of pixels differ in 149×131 at (29, 513) (threshold 0.10%) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0590-medians: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0590-calendar-byweek: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0590-calendar-byday: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0591-lab-bylab: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0591-lab-bystep: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0591-learning-records: GET /_app/immutable/chunks/{{hash}}.js requested 21× on a, 22× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | time-auth:rule-0591-student: GET /_app/immutable/chunks/{{hash}}.js requested 23× on a, 24× on b |
| `network` | `GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS1B.woff2` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS1B.woff2 |
| `network` | `GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg3.woff2` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg3.woff2 |
| `network` | `GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff2` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff2 |
| `network` | `GET /whiteboard-lib/chunks/directory-open-01563666-D4xXyWb_.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/directory-open-01563666-D4xXyWb_.js |
| `network` | `GET /whiteboard-lib/chunks/en-B4ZKOASM-ChUJlyYI.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/en-B4ZKOASM-ChUJlyYI.js |
| `network` | `GET /whiteboard-lib/chunks/file-open-7c801643-DZtJT5zp.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/file-open-7c801643-DZtJT5zp.js |
| `network` | `GET /whiteboard-lib/chunks/file-save-3189631c-CO9S4HFW.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/file-save-3189631c-CO9S4HFW.js |
| `network` | `GET /whiteboard-lib/chunks/prod--upHnhB8.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/prod--upHnhB8.js |
| `network` | `GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js |
| `network` | `GET /whiteboard-lib/chunks/roundRect-D01gJrlt.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/chunks/roundRect-D01gJrlt.js |
| `network` | `GET /whiteboard-lib/editor.css` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/editor.css |
| `network` | `GET /whiteboard-lib/editor.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/editor.js |
| `network` | `GET /whiteboard-lib/viewer.js` | reader-auth:rule-0592-stroke-saved: new request on b: GET /whiteboard-lib/viewer.js |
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

<details><summary>Detail of 22 difference(s)</summary>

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

`focus` `time-auth:rule-0591-lab-bystep`

```
 a "Learning records"
-a "Assignments"
\ No newline at end of file
+a "Change course"
\ No newline at end of file
```

… and 2 more in report.json.

</details>

Claim each one in the release's `claims.yaml` with the Rule or changelog entry that intends it, or fix it.

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | 1 finding (1 on production too) |
| catalogue | 1 finding (1 on production too) | holds | 1 finding (1 on production too) |
| live | 1 finding (1 on production too) | holds | 1 finding (1 on production too) |
| time | 1 finding (1 on production too) | holds | 1 finding (1 on production too) |

### Informing (44; 44 unclaimed): reported, never gates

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
| `asset-graph` | `reader` | reader: the asset graph changed: 191 → 191 immutable requests (JS 160 → 160, CSS 31 → 31), 1.0 MB → 1.1 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `catalogue` | catalogue: the asset graph changed: 20 → 20 immutable requests (JS 16 → 16, CSS 4 → 4), 317 KB → 323 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live` | live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 328 KB → 334 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reader-auth` | reader-auth: the asset graph changed: 1319 → 1319 immutable requests (JS 1146 → 1146, CSS 173 → 173), 10.1 MB → 10.2 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reference` | reference: the asset graph changed: 141 → 141 immutable requests (JS 119 → 119, CSS 22 → 22), 1.2 MB → 1.2 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live-auth` | live-auth: the asset graph changed: 196 → 196 immutable requests (JS 166 → 166, CSS 30 → 30), 1.3 MB → 1.3 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `time-auth` | time-auth: the asset graph changed: 248 → 255 immutable requests (JS 214 → 221, CSS 34 → 34), 3.6 MB → 3.7 MB; 7 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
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
| reader | manifest | 9 layers, 360.5 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 385.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 125 advisories, db built 2027-01-01T06:21:09Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 124 advisories, db built 2027-01-01T06:21:09Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 319.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.2 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 125 advisories, db built 2027-01-01T06:21:09Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 124 advisories, db built 2027-01-01T06:21:09Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 319.2 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 125 advisories, db built 2027-01-01T06:21:09Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 124 advisories, db built 2027-01-01T06:21:09Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 324.1 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 324.4 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 125 advisories, db built 2027-01-01T06:21:09Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 124 advisories, db built 2027-01-01T06:21:09Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 1.16 ms | 1.85 ms |
| b | 601 | 0 | 0 | 1.28 ms | 2.16 ms |

<details><summary>Informational (73)</summary>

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
- `asset-graph` reader: the asset graph changed: 191 → 191 immutable requests (JS 160 → 160, CSS 31 → 31), 1.0 MB → 1.1 MB; 0 network and 0 headers difference(s) are this churn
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
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `headers-policy` catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)

</details>

<sub>harness 1.69.3 (219e5e06c271, contract 1.69.2) · 2027-01-01T13:40:50.030Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×596, metrics-timing-histograms×32, third-party-requests×6261, persistence-stub-requests×277, oauth-callback-state×110, media-range-status×43, hashed-assets×22171, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>


</details>
