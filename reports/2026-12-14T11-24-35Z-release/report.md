## Release gate: sha-7d5732a beside 18.0.0

**Gate: FAIL**

#### New since the last forecast

**0 new, 0 gone** in the unclaimed set since the forecast of 2026-12-13T18:58:29.070Z (`sha-7d5732a`), beside the same baseline `18.0.0`. The previous forecast was judged by harness 1.67.0, this one by 1.67.2: a harness change can move differences too.

#### Causes and the PRs behind them

3 causes, 0 with a PR named. Nothing was merged since the forecast of `sha-7d5732a`. Each is matched by path: the PRs whose files touch what the cause is about, ranked by the direct ones (the app's own source for a page, a Dockerfile for an image) before the indirect (the shared packages, a manifest). A lead to ask, never a verdict.

| cause | differences | PRs |
| --- | --- | --- |
| screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) | 22 | none matched |
| network: GET /actor response schema changed: c#e#bb#a#ca#c#f# → #cad#e#f# | 10 | none matched |
| sbom: package bumped | 4 | none matched |

**No RCS: Gate FAIL. The Gate wins: no number talks a FAIL back on. The dimensions are shown for the 5 Whys, not for a decision.**

#### Claims owed (3)

One draft claim per cause, its scope narrowed and checked against this forecast's unclaimed differences: together they cover all 36, and none takes another cause's. Paste them under `claims:` in `release/claims.yaml` and name the Rule that intends each (`rule: "????"` is refused until you do), or drop `rule` and give the CHANGELOG entry as the reason, or fix the difference and drop its draft. On a forecast this takes the glance's place; the glance stays for release candidates.

```yaml
  # screenshot: #% of pixels differ in #×# at (#, #) (threshold #%): covers its 22 differences. Name the Rule that intends it, or fix it.
  - artefact: "screenshot"
    scope: "{catalogue:home,live:home,reader-auth:course,reader-auth:rule-0582-course,reader-auth:rule-0582-lab-step,reader-auth:rule-0582-lab-step-2,reader-auth:rule-0582-lab-step-back,reader-auth:rule-0583-online-list,reader-auth:rule-0583-profile-menu,reader-auth:rule-0584-notebook-cell-2,reader-auth:rule-0585-course-dark,reader-auth:rule-0585-preferences-after-reload,reader-auth:rule-0587-calendar-assessments,reader-auth:rule-0588-lecturer-locked,reader-auth:rule-0588-student-hidden,reader-auth:rule-0588-student-locked-card,reader-auth:topic,reader:course,reader:lab-step,reader:lab-step-2,reader:topic,reference:lab}"
    rule: "????"
    reason: "#% of pixels differ in #×# at (#, #) (threshold #%): 22 differences (reader, catalogue, live; 22 pages)"
  # network: GET /actor response schema changed: c#e#bb#a#ca#c#f# → #cad#e#f#: covers its 10 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /actor"
    rule: "????"
    reason: "GET /actor response schema changed: c#e#bb#a#ca#c#f# → #cad#e#f#: 10 differences (reader, live; 10 pages)"
  # sbom: package bumped: covers its 4 differences. Name the Rule that intends it, or fix it.
  - artefact: "sbom"
    scope: "*/{tutors-catalogue,tutors-live,tutors-reader,tutors-time}"
    rule: "????"
    reason: "package bumped: 4 differences (reader, catalogue, live, time; 4 packages)"
```

7 of 8 dimensions measured (weight 95 of 100, renormalised); the rest are not measured and not counted.

| dimension | weight | score | floor | where it lost points |
| --- | --- | --- | --- | --- |
| Claim coverage | 20 | **0** | **breached** | −20 unclaimed: screenshot /course/localhost:8080: reader:course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); −20 unclaimed: screenshot /topic/localhost:8080/unit-1/topic-01: reader:topic: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); −20 unclaimed: screenshot /lab/localhost:8080/unit-1/topic-01/book-lab-01: reader:lab-step: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); −20 unclaimed: screenshot /lab/localhost:8080/unit-1/topic-01/book-lab-01/Step-01: reader:lab-step-2: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%); −20 unclaimed: screenshot /: catalogue:home: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) (and 31 more like it, not counted again: report.html#differences); −15 stale claim network * /api/{me,profile,presence,analytics,courses/visit}: matched nothing (Rule 0072: the reader stores a signed-in student's data through its /api routes, under the session's login); −15 stale claim network * /api/whiteboard*: matched nothing (Rule 0068: a signed-in student's whiteboard edits are saved through the server, in a room only its owner can read or overwrite); −15 stale claim persistence */tutors-connect-{courses,profiles}: matched nothing (Rule 0072: student rows are written by the reader's server under the session's login, not by the browser); −15 stale claim network GET /api/time/*: matched nothing (CHANGELOG Unreleased (Time): the dashboard loads time data from the reader); −15 stale claim logs reader-auth/{courseId,role}: matched nothing (CHANGELOG Unreleased (Time): the reader logs each time data read with the course and the viewer's role (logs) (PR #320)); −15 stale claim image-manifest */base: matched nothing (Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541)); −10 stale claim sbom */node: matched nothing (Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541)) (and 4 more like it, not counted again) |
| Noise health | 15 | **80** |  | −5 mask realtime-rest-fallback-warning fired nothing in this run (a mask that never fires is a mask to delete); −5 mask course-media-http2-reset fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-encoding fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-transfer fired nothing in this run (a mask that never fires is a mask to delete) |
| Statistical margin | 10 | **100** |  | — |
| Rehearsals | 10 | **100** |  | — |
| Test signal | 15 | **0** | **breached** | −30 mutation score 76.03% on @tutors/course, below 80%; −30 mutation score 72.73% on @tutors/i18n, below 80%; −30 mutation score 44.44% on @tutors/themes, below 80%; −30 mutation score 72.5% on @tutors/tutors-cli, below 80%; −30 mutation score 56.09% on @tutors/ui-navigators, below 80%; −30 mutation score 27.85% on @tutors/ui-primitives, below 80% |
| Requirements traceability | 10 | **30** |  | −10 claim 6 (logs reader-auth/{courseId,role}) names #320, not between 18.0.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 7 (image-manifest */base) names #541, not between 18.0.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 8 (sbom */node) names #541, not between 18.0.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 9 (network POST /api/live/activity) names #481, not between 18.0.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 10 (persistence */realtime_claim_live_publish) names #481, not between 18.0.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 11 (persistence */realtime_watch) names #481, not between 18.0.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 12 (network GET /_app/immutable/chunks/\{\{hash\}\}.js) names #478, #481, not between 18.0.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry |
| Change risk | 15 | **100** |  | — |
| Post-deploy history | 5 | not measured |  | needs the last release's post-deploy record: pass --post-deploy <its run dir or report.json> |

_Visual management: never an input to the gate or the exit code. Every deduction names its evidence in confidence.json._

#### Change risk per PR

**Change risk 100 (100 − 0), v18.0.0..7d5732ae9d121a18cbe99572f0c106100424c241: 0 of 0 PRs carry a finding.**

| PR | title | churn | files | hotspots | tests ÷ production | reviewed | first contribution | points | where the points went |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

- churn: reader 2 (median 213.5), catalogue 2 (median 52.5), live 2 (median 47.5), time 2 (median 76)
- hotspots: 50 file(s) changed in 3+ of the last 6 releases; touched this release: none
- ownership: no file with 3+ authors
- orphans: 0 diff(s) with no changelog entry (pnpm release:changelog --json); entries not measured (CHANGELOG.md at 7d5732ae9d121a18cbe99572f0c106100424c241 has no "### v7d5732ae9d121a18cbe99572f0c106100424c241" entries under a product section)
- tests: no production lines changed
- reviews: 0 approved, 0 not
- dependencies: no major bump; 0 new direct dependencies

Not measured: orphan entries (a changelog entry with no diff) (CHANGELOG.md at 7d5732ae9d121a18cbe99572f0c106100424c241 has no "### v7d5732ae9d121a18cbe99572f0c106100424c241" entries under a product section).

_Contributor lines are for trends and glances, never for reviewing people: a first contribution is a fact and costs nothing on its own. Every deduction, with the PR, the file and the link, is in changes.json._

2026-12-14T11:24:35.642Z — exit code **1**

| step | result | report |
| --- | --- | --- |
| release | FAIL |  |

<details><summary>release: FAIL</summary>

## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.0.0` | `quay.io/tutors-sdk/tutors-reader:sha-7d5732a` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.0.0` | `quay.io/tutors-sdk/tutors-catalogue:sha-7d5732a` |
| live | `quay.io/tutors-sdk/tutors-live:18.0.0` | `quay.io/tutors-sdk/tutors-live:sha-7d5732a` |
| time | `quay.io/tutors-sdk/tutors-time:18.0.0` | `quay.io/tutors-sdk/tutors-time:sha-7d5732a` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` · rev `0d83a7c25e59` · version `18.0.0` | `sha256:ecd1bc8f84d08a2b17a675e03cb74016391a3820307742881d0c03d4de741506` · rev `7d5732ae9d12` · version `sha-7d5732a` |
| catalogue image | `sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:8b9c5107fd33ba989fd4f17d4c3625ec38bc8e9df08afa02294ece0b8db65712` · rev `7d5732ae9d12` · version `sha-7d5732a` |
| live image | `sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:44c21a884531f9ae009ab4eb751698a95f937d66b5720a5a67eddb5e36a221d7` · rev `7d5732ae9d12` · version `sha-7d5732a` |
| time image | `sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:1dee7189ae1ba5418229848979d94aeb8e5547eb6f97cbad19d555660be122e9` · rev `7d5732ae9d12` · version `sha-7d5732a` |

- 36 unclaimed diff(s)
- 11 claim(s) matched nothing and should be removed from the changelog
- A/A consulted: clean at 2026-12-13T16:27:04.835Z
- In-run A/A (a to a2, 1 run, dom, network, console, headers, axe, focus; 6 journey(s)): clean. Reported, never gates.

### 36 unclaimed differences, 3 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 22 | reader, catalogue, live | 22: `catalogue:home`, `live:home`, `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0582-lab-step`, `reader-auth:rule-0582-lab-step-2` and 16 more | reader:course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `network` GET /actor response schema changed: c#e#bb#a#ca#c#f# → #cad#e#f# | 10 | reader, live | 10: `live-auth:rule-0589-courses`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0586-turned-away` and 4 more | reader-auth:rule-0588-lecturer-locked: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `sbom` package bumped (4 packages: `tutors-catalogue`, `tutors-live`, `tutors-reader`, `tutors-time`) | 4 | reader, catalogue, live, time | — | reader: package bumped: tutors-reader 18.0.0 → 17.1.0 |

Moved together on the same pages, so likely one change each:

- `network`, `screenshot` on 6 pages (12 differences): `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0587-calendar-assessments`, `reader-auth:rule-0588-lecturer-locked`, `reader-auth:rule-0588-student-hidden`

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0582-signed-in-lab`: Rule 0582 (exercises 0011, 0250, 0252, 0260, 0303, 0330): 5 differences in network, screenshot
- `rule-0588-content-lock`: Rule 0588 (exercises 0052, 0053, 0054): 5 differences in network, screenshot
- `rule-0583-presence`: Rule 0583 (exercises 0046, 0064, 0280): 3 differences in network, screenshot
- `rule-0585-preferences`: Rule 0585 (exercises 0037, 0038, 0039): 3 differences in network, screenshot
- `rule-0584-quiz-notebook-talk`: Rule 0584 (exercises 0047, 0049, 0050): 2 differences in network, screenshot
- `rule-0587-calendar-llm`: Rule 0587 (exercises 0042, 0284): 2 differences in network, screenshot
- `rule-0586-private-course`: Rule 0586 (exercises 0011, 0267): 1 difference in network
- `rule-0589-live`: Rule 0589 (exercises 0330, 0335): 1 difference in network
- `rule-0592-whiteboard`: Rule 0592 (exercises 0275, 0276): 1 difference in network

### Unclaimed differences (36)

| artefact | scope | what changed |
|---|---|---|
| `screenshot` | `reader:course` | reader:course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader:topic` | reader:topic: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader:lab-step` | reader:lab-step: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader:lab-step-2` | reader:lab-step-2: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `catalogue:home` | catalogue:home: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `live:home` | live:home: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:course` | reader-auth:course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:topic` | reader-auth:topic: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reference:lab` | reference:lab: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-lecturer-locked` | reader-auth:rule-0588-lecturer-locked: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-student-hidden` | reader-auth:rule-0588-student-hidden: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-student-locked-card` | reader-auth:rule-0588-student-locked-card: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-course` | reader-auth:rule-0582-course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step` | reader-auth:rule-0582-lab-step: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step-2` | reader-auth:rule-0582-lab-step-2: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step-back` | reader-auth:rule-0582-lab-step-back: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0583-profile-menu` | reader-auth:rule-0583-profile-menu: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0583-online-list` | reader-auth:rule-0583-online-list: 0.23% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0585-course-dark` | reader-auth:rule-0585-course-dark: 0.18% of pixels differ in 546×13 at (399, 749) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: 0.18% of pixels differ in 546×13 at (399, 749) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0587-calendar-assessments` | reader-auth:rule-0587-calendar-assessments: 0.23% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `network` | `GET /actor` | reader-auth:rule-0588-lecturer-locked: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0588-student-hidden: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | live-auth:rule-0589-courses: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0582-course: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0583-profile-menu: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0584-talk-slide-2: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0585-course-dark: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0586-turned-away: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0587-calendar-assessments: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `network` | `GET /actor` | reader-auth:rule-0592-stroke-saved: GET /actor response schema changed: c5e1bb3a4ca4c6f8 → 67631cad1e1f4189 |
| `sbom` | `reader/tutors-reader` | reader: package bumped: tutors-reader 18.0.0 → 17.1.0 |
| `sbom` | `catalogue/tutors-catalogue` | catalogue: package bumped: tutors-catalogue 18.0.0 → 17.1.0 |
| `sbom` | `live/tutors-live` | live: package bumped: tutors-live 18.0.0 → 17.1.0 |
| `sbom` | `time/tutors-time` | time: package bumped: tutors-time 18.0.0 → 17.1.0 |

<details><summary>Detail of 22 difference(s)</summary>

`screenshot` `reader:course`

```
diff image: diff/anonymous-student-reads-course-1/reader_course.png
```

`screenshot` `reader:topic`

```
diff image: diff/anonymous-student-reads-course-1/reader_topic.png
```

`screenshot` `reader:lab-step`

```
diff image: diff/anonymous-student-reads-course-1/reader_lab-step.png
```

`screenshot` `reader:lab-step-2`

```
diff image: diff/anonymous-student-reads-course-1/reader_lab-step-2.png
```

`screenshot` `catalogue:home`

```
diff image: diff/catalogue-loads-1/catalogue_home.png
```

`screenshot` `live:home`

```
diff image: diff/live-loads-1/live_home.png
```

`screenshot` `reader-auth:course`

```
diff image: diff/student-signs-in-1/reader-auth_course.png
```

`screenshot` `reader-auth:topic`

```
diff image: diff/student-signs-in-1/reader-auth_topic.png
```

`screenshot` `reference:lab`

```
diff image: diff/reference-course-reads-1/reference_lab.png
```

`screenshot` `reader-auth:rule-0588-lecturer-locked`

```
diff image: diff/rule-0588-content-lock-1/reader-auth_rule-0588-lecturer-locked.png
```

`screenshot` `reader-auth:rule-0588-student-hidden`

```
diff image: diff/rule-0588-content-lock-1/reader-auth_rule-0588-student-hidden.png
```

`screenshot` `reader-auth:rule-0588-student-locked-card`

```
diff image: diff/rule-0588-content-lock-1/reader-auth_rule-0588-student-locked-card.png
```

`screenshot` `reader-auth:rule-0582-course`

```
diff image: diff/rule-0582-signed-in-lab-1/reader-auth_rule-0582-course.png
```

`screenshot` `reader-auth:rule-0582-lab-step`

```
diff image: diff/rule-0582-signed-in-lab-1/reader-auth_rule-0582-lab-step.png
```

`screenshot` `reader-auth:rule-0582-lab-step-2`

```
diff image: diff/rule-0582-signed-in-lab-1/reader-auth_rule-0582-lab-step-2.png
```

`screenshot` `reader-auth:rule-0582-lab-step-back`

```
diff image: diff/rule-0582-signed-in-lab-1/reader-auth_rule-0582-lab-step-back.png
```

`screenshot` `reader-auth:rule-0583-profile-menu`

```
diff image: diff/rule-0583-presence-1/reader-auth_rule-0583-profile-menu.png
```

`screenshot` `reader-auth:rule-0583-online-list`

```
diff image: diff/rule-0583-presence-1/reader-auth_rule-0583-online-list.png
```

`screenshot` `reader-auth:rule-0584-notebook-cell-2`

```
diff image: diff/rule-0584-quiz-notebook-talk-1/reader-auth_rule-0584-notebook-cell-2.png
```

`screenshot` `reader-auth:rule-0585-course-dark`

```
diff image: diff/rule-0585-preferences-1/reader-auth_rule-0585-course-dark.png
```

… and 2 more in report.json.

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
| `asset-graph` | `catalogue` | catalogue: the asset graph changed: 19 → 19 immutable requests (JS 15 → 15, CSS 4 → 4), 313 KB → 313 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live` | live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 324 KB → 324 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reader-auth` | reader-auth: the asset graph changed: 1253 → 1253 immutable requests (JS 1080 → 1080, CSS 173 → 173), 10.1 MB → 10.1 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reference` | reference: the asset graph changed: 133 → 133 immutable requests (JS 111 → 111, CSS 22 → 22), 1.2 MB → 1.2 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live-auth` | live-auth: the asset graph changed: 190 → 190 immutable requests (JS 160 → 160, CSS 30 → 30), 1.3 MB → 1.3 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `time-auth` | time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 3.6 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Claim hygiene

11 claim(s) cover 0 failing hunk(s): 0 hunk(s) per claim, at most 0 under one claim (flagged above 10).

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-14T06:33:18Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 1.44 ms | 2.53 ms |
| b | 601 | 0 | 0 | 1.45 ms | 2.79 ms |

<details><summary>Informational (65)</summary>

- `console` reader:home: console message gone on b
- `timing` journey live-loads median 849ms → 1032ms but not significant (p=0.210, +22%, n=5/5; smallest slowdown 5/5 runs could detect: about 120%)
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
- `asset-graph` catalogue: the asset graph changed: 19 → 19 immutable requests (JS 15 → 15, CSS 4 → 4), 313 KB → 313 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 324 KB → 324 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reader-auth: the asset graph changed: 1253 → 1253 immutable requests (JS 1080 → 1080, CSS 173 → 173), 10.1 MB → 10.1 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reference: the asset graph changed: 133 → 133 immutable requests (JS 111 → 111, CSS 22 → 22), 1.2 MB → 1.2 MB; 0 network and 0 headers difference(s) are this churn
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
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `headers-policy` catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)

</details>

<details><summary>Stale claims (11)</summary>

- `network` `* /api/{me,profile,presence,analytics,courses/visit}` — Rule 0072: the reader stores a signed-in student's data through its /api routes, under the session's login
- `network` `* /api/whiteboard*` — Rule 0068: a signed-in student's whiteboard edits are saved through the server, in a room only its owner can read or overwrite
- `persistence` `*/tutors-connect-{courses,profiles}` — Rule 0072: student rows are written by the reader's server under the session's login, not by the browser
- `network` `GET /api/time/*` — CHANGELOG Unreleased (Time): the dashboard loads time data from the reader
- `logs` `reader-auth/{courseId,role}` — CHANGELOG Unreleased (Time): the reader logs each time data read with the course and the viewer's role (logs) (PR #320)
- `image-manifest` `*/base` — Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541)
- `sbom` `*/node` — Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541)
- `network` `POST /api/live/activity` — Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: the reader sends each learning event to its own server (POST /api/live/activity) instead of broadcasting it from the browser (#481)
- `persistence` `*/realtime_claim_live_publish` — Rule 0331: When the reader's server receives a learning event, the reader shall publish it only to the activity feeds a live dashboard has watched in the last 90 seconds. — Rule 0331: the reader's server claims the topics to publish to, and charges the day's Live budget, through realtime_claim_live_publish (#481)
- `persistence` `*/realtime_watch` — Rule 0334: While it shows a course or the platform feed, the live dashboard shall report itself as a watcher of that feed every 60 seconds. — Rule 0334: while it shows a course or the platform feed, Tutors Live reports itself as a watcher of that feed through realtime_watch every 60 seconds (#481)
- `network` `GET /_app/immutable/chunks/\{\{hash\}\}.js` — Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481)

</details>

<sub>harness 1.67.2 (ce5e29b73455, contract 1.67.2) · 2026-12-14T11:24:35.642Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×6985, persistence-stub-requests×290, oauth-callback-state×110, media-range-status×40, chromium-compute-pressure-policy×1, hashed-assets×21242, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>


</details>
