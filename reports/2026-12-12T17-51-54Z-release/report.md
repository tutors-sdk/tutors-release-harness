## Release gate: sha-7d5732a beside 17.1.0

**Gate: PASS**

#### New since the last forecast

**41 new, 0 gone** in the unclaimed set since the forecast of 2026-12-08T14:03:46.888Z (`sha-63a4f18`), beside the same baseline `17.1.0`. By artefact: dom +1 −0 · sbom +40 −0.

| artefact | scope | what |
| --- | --- | --- |
| dom | reader-auth:rule-0585-preferences-after-reload | reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −0 lines at line 76) |
| sbom | reader/bsdutils | reader: package bumped: bsdutils 1:2.38.1-5+deb12u3 → 1:2.38.1-5+deb12u4 |
| sbom | reader/libblkid1 | reader: package bumped: libblkid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| sbom | reader/libc-bin | reader: package bumped: libc-bin 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| sbom | reader/libc6 | reader: package bumped: libc6 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| sbom | reader/libmount1 | reader: package bumped: libmount1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| sbom | reader/libsmartcols1 | reader: package bumped: libsmartcols1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| sbom | reader/libuuid1 | reader: package bumped: libuuid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| sbom | reader/mount | reader: package bumped: mount 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| sbom | reader/util-linux | reader: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| sbom | reader/util-linux-extra | reader: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| sbom | catalogue/bsdutils | catalogue: package bumped: bsdutils 1:2.38.1-5+deb12u3 → 1:2.38.1-5+deb12u4 |
| sbom | catalogue/libblkid1 | catalogue: package bumped: libblkid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| sbom | catalogue/libc-bin | catalogue: package bumped: libc-bin 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| sbom | catalogue/libc6 | catalogue: package bumped: libc6 2.36-9+deb12u14 → 2.36-9+deb12u15 |

and 26 more new: each is in the report's unclaimed differences below.

#### Causes and the PRs behind them

19 causes, 19 with a PR named. Merged since the forecast of `sha-63a4f18`: [#639](https://github.com/tutors-sdk/tutors-mono-repo/pull/639), [#641](https://github.com/tutors-sdk/tutors-mono-repo/pull/641), [#642](https://github.com/tutors-sdk/tutors-mono-repo/pull/642), [#666](https://github.com/tutors-sdk/tutors-mono-repo/pull/666). No cause is new since then. Each is matched by path: the PRs whose files touch what the cause is about, ranked by the direct ones (the app's own source for a page, a Dockerfile for an image) before the indirect (the shared packages, a manifest). A lead to ask, never a verdict.

| cause | differences | PRs |
| --- | --- | --- |
| sbom: package bumped | 76 | [#619](https://github.com/tutors-sdk/tutors-mono-repo/pull/619) (7 files, 4 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (7 files, 2 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (6 files, 1 direct) and 15 more |
| dom: semantic DOM differs (+# −# lines at line #) | 49 | [#571](https://github.com/tutors-sdk/tutors-mono-repo/pull/571) (16 files, 12 direct), [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct) and 23 more |
| network: new request on b: GET /actor | 14 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#571](https://github.com/tutors-sdk/tutors-mono-repo/pull/571) (10 files, 6 direct) and 23 more |
| network: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=# | 9 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| focus: keyboard order changed (# stops on a, # on b) | 7 | [#571](https://github.com/tutors-sdk/tutors-mono-repo/pull/571) (13 files, 9 direct), [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct) and 23 more |
| network: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=# | 7 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) | 7 | [#571](https://github.com/tutors-sdk/tutors-mono-repo/pull/571) (13 files, 9 direct), [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct) and 23 more |
| network: new request on b: GET {{asset}} | 6 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| network: request no longer made on b: GET {{asset}} | 6 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| network: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=# | 4 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#571](https://github.com/tutors-sdk/tutors-mono-repo/pull/571) (10 files, 6 direct) and 23 more |
| network: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=# | 4 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#571](https://github.com/tutors-sdk/tutors-mono-repo/pull/571) (10 files, 6 direct) and 23 more |
| network: request no longer made on b: GET /course/localhost:#/__data.json?x-sveltekit-invalidated=# | 2 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| logs: info-level lines | 1 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| metrics: http_request_duration_seconds_count moved by # on a and # on b under the same traffic | 1 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| metrics: http_requests_total moved by # on a and # on b under the same traffic | 1 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| network: request no longer made on b: GET /__data.json?x-sveltekit-trailing-slash=#&x-sveltekit-invalidated=# | 1 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| network: request no longer made on b: GET /course/reference-course/__data.json?x-sveltekit-invalidated=# | 1 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |
| network: request no longer made on b: GET /lab/harness-fixture/unit-#/topic-#/book-lab-#/__data.json?x-sveltekit-invalidated=# | 1 | [#571](https://github.com/tutors-sdk/tutors-mono-repo/pull/571) (7 files, 3 direct), [#639](https://github.com/tutors-sdk/tutors-mono-repo/pull/639) (8 files, 1 direct), [#619](https://github.com/tutors-sdk/tutors-mono-repo/pull/619) (2 files, 1 direct) and 22 more |
| network: request no longer made on b: GET /note/reference-course/topic-#-reference/note-#/__data.json?x-sveltekit-invalidated=# | 1 | [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) (9 files, 7 direct), [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) (44 files, 6 direct), [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) (22 files, 4 direct) and 23 more |

**PASS, explained: all 198 differences no claim covers yet are pinned on the PR that made them, declared in its CHANGELOG line (#593: 49, #641: 40, #643: 4) or traced by its code (#605: 43, #624: 24, #593: 14, #589: 12, #571: 8, #609: 4). Nothing is owed on main; the release author pastes the claims when the release is cut. 8 claims (8 seen matching beside 17.0.0) matched nothing because 17.1.0 already ships what they claim: archive them from release/claims.yaml. Warning: 6 PRs' hints leave out what its code moved (#605 says (sbom); its code also moved network (40), metrics (2), logs (1); #624 has no hint; its code also moved sbom (24); #593 says (dom, axe, network, headers, sbom); its code also moved focus (7), screenshot (7); #589 says (sbom); its code also moved network (12); #571 says (logs, network); its code also moved sbom (8); #609 has no hint; its code also moved network (4)); fix the title so the release's changelog says so.**

#### Claims owed (19)

One draft claim per cause, its scope narrowed and checked against this forecast's unclaimed differences: together they cover all 198, and none takes another cause's. Paste them under `claims:` in `release/claims.yaml` and name the Rule that intends each (`rule: "????"` is refused until you do), or drop `rule` and give the CHANGELOG entry as the reason, or fix the difference and drop its draft. On a forecast this takes the glance's place; the glance stays for release candidates.

```yaml
  # sbom: package bumped: covers its 76 differences. Name the Rule that intends it, or fix it.
  - artefact: "sbom"
    scope: "*/{apt,bsdutils,dompurify,libapt-pkg6.0,libblkid1,libc-bin,libc6,libmount1,libpam-modules,libpam-modules-bin,libpam-runtime,libpam0g,libsmartcols1,libuuid1,libzstd1,mount,util-linux,util-linux-extra,zlib1g}"
    rule: "????"
    reason: "package bumped: 76 differences (reader, catalogue, live, time; 19 packages); likely #619, #593, #589"
  # dom: semantic DOM differs (+# −# lines at line #): covers its 49 differences. Name the Rule that intends it, or fix it.
  - artefact: "dom"
    scope: "{catalogue:home,live-auth:rule-0589-courses,live-auth:rule-0589-students,live:home,reader-auth:course,reader-auth:rule-0582-course,reader-auth:rule-0582-lab-step,reader-auth:rule-0582-lab-step-2,reader-auth:rule-0582-lab-step-back,reader-auth:rule-0583-profile-menu,reader-auth:rule-0584-notebook-cell-2,reader-auth:rule-0584-quiz-results,reader-auth:rule-0584-talk-slide-2,reader-auth:rule-0585-course-dark,reader-auth:rule-0585-preferences-after-reload,reader-auth:rule-0586-turned-away,reader-auth:rule-0586-turned-away-again,reader-auth:rule-0587-llm,reader-auth:rule-0588-lecturer-locked,reader-auth:rule-0588-student-hidden,reader-auth:rule-0588-student-locked-card,reader-auth:rule-0592-stroke-saved,reader-auth:topic,reader:course,reader:home,reader:lab-step,reader:lab-step-2,reader:search,reader:search-results,reader:topic,reference:course,reference:lab,reference:note,reference:topic,time-auth:rule-0590-calendar-byday,time-auth:rule-0590-calendar-byweek,time-auth:rule-0590-medians,time-auth:rule-0591-lab-bylab,time-auth:rule-0591-lab-bystep,time-auth:rule-0591-learning-records,time-auth:rule-0591-student}"
    rule: "????"
    reason: "semantic DOM differs (+# −# lines at line #): 49 differences (reader, catalogue, live, time; 41 pages); likely #571, #605, #589"
  # network: new request on b: GET /actor: covers its 14 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /actor"
    rule: "????"
    reason: "new request on b: GET /actor: 14 differences (reader, live; 14 pages); likely #605, #589, #571"
  # network: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=#: covers its 9 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /course/harness-rules/__data.json\\?x-sveltekit-invalidated=100"
    rule: "????"
    reason: "request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=#: 9 differences (reader; 9 pages); likely #605, #589, #593"
  # focus: keyboard order changed (# stops on a, # on b): covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "focus"
    scope: "{catalogue:home,live-auth:rule-0589-courses,live-auth:rule-0589-students,live:home,reader-auth:rule-0586-turned-away,reader-auth:rule-0586-turned-away-again,reader:home}"
    rule: "????"
    reason: "keyboard order changed (# stops on a, # on b): 7 differences (reader, catalogue, live; 7 pages); likely #571, #605, #589"
  # network: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=#: covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /auth/harness-rules/__data.json\\?x-sveltekit-invalidated=10"
    rule: "????"
    reason: "request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=#: 7 differences (reader; 7 pages); likely #605, #589, #593"
  # screenshot: #% of pixels differ in #×# at (#, #) (threshold #%): covers its 7 differences. Name the Rule that intends it, or fix it.
  - artefact: "screenshot"
    scope: "{catalogue:home,live-auth:rule-0589-courses,live-auth:rule-0589-students,live:home,reader-auth:rule-0586-turned-away,reader-auth:rule-0586-turned-away-again,reader:home}"
    rule: "????"
    reason: "#% of pixels differ in #×# at (#, #) (threshold #%): 7 differences (reader, catalogue, live; 7 pages); likely #571, #605, #589"
  # network: new request on b: GET {{asset}}: covers its 6 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /_app/immutable/{assets/24.\\{\\{hash\\}\\}.css,nodes/24.\\{\\{hash\\}\\}.js}"
    rule: "????"
    reason: "new request on b: GET {{asset}}: 6 differences (reader; 3 pages; 2 names); likely #605, #589, #593"
  # network: request no longer made on b: GET {{asset}}: covers its 6 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /_app/immutable/{assets/23.\\{\\{hash\\}\\}.css,nodes/23.\\{\\{hash\\}\\}.js}"
    rule: "????"
    reason: "request no longer made on b: GET {{asset}}: 6 differences (reader; 3 pages; 2 names); likely #605, #589, #593"
  # network: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=#: covers its 4 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /auth/harness-fixture/__data.json\\?x-sveltekit-invalidated=10"
    rule: "????"
    reason: "request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=#: 4 differences (reader, live; 4 pages); likely #605, #589, #571"
  # network: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=#: covers its 4 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /course/harness-fixture/__data.json\\?x-sveltekit-invalidated=100"
    rule: "????"
    reason: "request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=#: 4 differences (reader, live; 4 pages); likely #605, #589, #571"
  # network: request no longer made on b: GET /course/localhost:#/__data.json?x-sveltekit-invalidated=#: covers its 2 differences. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /course/localhost:8080/__data.json\\?x-sveltekit-invalidated=100"
    rule: "????"
    reason: "request no longer made on b: GET /course/localhost:#/__data.json?x-sveltekit-invalidated=#: 2 differences (reader; 2 pages); likely #605, #589, #593"
  # logs: info-level lines: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "logs"
    scope: "reader/info"
    rule: "????"
    reason: "info-level lines: 1 difference (reader; 1 name); likely #605, #589, #593"
  # metrics: http_request_duration_seconds_count moved by # on a and # on b under the same traffic: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "metrics"
    scope: "reader/http_request_duration_seconds_count"
    rule: "????"
    reason: "http_request_duration_seconds_count moved by # on a and # on b under the same traffic: 1 difference (reader); likely #605, #589, #593"
  # metrics: http_requests_total moved by # on a and # on b under the same traffic: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "metrics"
    scope: "reader/http_requests_total"
    rule: "????"
    reason: "http_requests_total moved by # on a and # on b under the same traffic: 1 difference (reader); likely #605, #589, #593"
  # network: request no longer made on b: GET /__data.json?x-sveltekit-trailing-slash=#&x-sveltekit-invalidated=#: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /__data.json\\?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=100"
    rule: "????"
    reason: "request no longer made on b: GET /__data.json?x-sveltekit-trailing-slash=#&x-sveltekit-invalidated=#: 1 difference (reader; 1 page); likely #605, #589, #593"
  # network: request no longer made on b: GET /course/reference-course/__data.json?x-sveltekit-invalidated=#: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /course/reference-course/__data.json\\?x-sveltekit-invalidated=100"
    rule: "????"
    reason: "request no longer made on b: GET /course/reference-course/__data.json?x-sveltekit-invalidated=#: 1 difference (reader; 1 page); likely #605, #589, #593"
  # network: request no longer made on b: GET /lab/harness-fixture/unit-#/topic-#/book-lab-#/__data.json?x-sveltekit-invalidated=#: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /lab/harness-fixture/unit-1/topic-01/book-lab-01/__data.json\\?x-sveltekit-invalidated=100"
    rule: "????"
    reason: "request no longer made on b: GET /lab/harness-fixture/unit-#/topic-#/book-lab-#/__data.json?x-sveltekit-invalidated=#: 1 difference (live; 1 page); likely #571, #639, #619"
  # network: request no longer made on b: GET /note/reference-course/topic-#-reference/note-#/__data.json?x-sveltekit-invalidated=#: covers its 1 difference. Name the Rule that intends it, or fix it.
  - artefact: "network"
    scope: "GET /note/reference-course/topic-07-reference/note-1/__data.json\\?x-sveltekit-invalidated=100"
    rule: "????"
    reason: "request no longer made on b: GET /note/reference-course/topic-#-reference/note-#/__data.json?x-sveltekit-invalidated=#: 1 difference (reader; 1 page); likely #605, #589, #593"
```

7 of 8 dimensions measured (weight 95 of 100, renormalised); the rest are not measured and not counted.

| dimension | weight | score | floor | where it lost points |
| --- | --- | --- | --- | --- |
| Claim coverage | 20 | **0** | **breached** | −20 unclaimed: dom /: reader:home: semantic DOM differs (+2 −0 lines at line 23); −20 unclaimed: dom /: reader:home: semantic DOM differs (+1 −1 lines at line 64); −20 unclaimed: dom /course/localhost:8080: reader:course: semantic DOM differs (+1 −1 lines at line 49); −20 unclaimed: dom /topic/localhost:8080/unit-1/topic-01: reader:topic: semantic DOM differs (+1 −1 lines at line 67); −20 unclaimed: dom /lab/localhost:8080/unit-1/topic-01/book-lab-01: reader:lab-step: semantic DOM differs (+1 −1 lines at line 86) (and 193 more like it, not counted again: report.html#differences); −15 stale claim network * /api/{me,profile,presence,analytics,courses/visit}: matched nothing (Rule 0072: the reader stores a signed-in student's data through its /api routes, under the session's login); −15 stale claim network * /api/whiteboard*: matched nothing (Rule 0068: a signed-in student's whiteboard edits are saved through the server, in a room only its owner can read or overwrite); −15 stale claim persistence */tutors-connect-{courses,profiles}: matched nothing (Rule 0072: student rows are written by the reader's server under the session's login, not by the browser); −15 stale claim network GET /api/time/*: matched nothing (CHANGELOG Unreleased (Time): the dashboard loads time data from the reader); −15 stale claim logs reader-auth/{courseId,role}: matched nothing (CHANGELOG Unreleased (Time): the reader logs each time data read with the course and the viewer's role (logs) (PR #320)); −15 stale claim network POST /api/live/activity: matched nothing (Rule 0330: the reader sends each learning event to its own server (POST /api/live/activity) instead of broadcasting it from the browser (#481)); −10 stale claim persistence */realtime_claim_live_publish: matched nothing (Rule 0331: the reader's server claims the topics to publish to, and charges the day's Live budget, through realtime_claim_live_publish (#481)) (and 1 more like it, not counted again); −5 claim network GET /_app/immutable/chunks/\{\{hash\}\}.js covers 20 hunks at once (not narrow) |
| Noise health | 15 | **80** |  | −5 mask realtime-rest-fallback-warning fired nothing in this run (a mask that never fires is a mask to delete); −5 mask course-media-http2-reset fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-encoding fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-transfer fired nothing in this run (a mask that never fires is a mask to delete) |
| Statistical margin | 10 | **100** |  | — |
| Rehearsals | 10 | **100** |  | — |
| Test signal | 15 | **0** | **breached** | −30 mutation score 76.03% on @tutors/course, below 80%; −30 mutation score 72.73% on @tutors/i18n, below 80%; −30 mutation score 44.44% on @tutors/themes, below 80%; −30 mutation score 56.09% on @tutors/ui-navigators, below 80%; −30 mutation score 27.85% on @tutors/ui-primitives, below 80% |
| Requirements traceability | 10 | **0** | **breached** | floor 21 orphan changes between the tags (a changelog entry with no diff, or a diff with no entry); each costs change risk its points; −10 changelog entry "#571 feat(release): fail fast when a deployment lacks an environment variable or a usable service key (logs, network)" has no claim; −20 changelog entry "#576 fix(nightly): make the Nightly green again (calendar journey, stack clock, mutation dry run and floor)" has no EARS file; −10 changelog entry "#580 feat(create): tutors validate on the CLI (sbom)" has no claim; −20 changelog entry "#590 fix(reader): save content locks independently of student lists (network, persistence)" has no EARS file; −10 changelog entry "#590 fix(reader): save content locks independently of student lists (network, persistence)" has no claim; −10 changelog entry "#593 feat(validator): add course validation app (dom, axe, network, headers, sbom)" has no claim; −10 changelog entry "#636 feat(release): archive release/claims.yaml in the deploy pin pull request (none)" has no claim; −20 changelog entry "#643 fix(deps): dompurify 3.5.1 for CVE-2026-144292" has no EARS file; −10 changelog entry "#643 fix(deps): dompurify 3.5.1 for CVE-2026-144292" has no claim; −10 changelog entry "#635 fix(i18n): translate the Irish lecturer panel and menu strings (dom)" has no claim; −20 changelog entry "#637 feat(a11y): trapFocus and announce in @tutors/a11y (none)" has no EARS file; −10 changelog entry "#637 feat(a11y): trapFocus and announce in @tutors/a11y (none)" has no claim; −20 changelog entry "#638 feat(community): measure time to first response on outside pull requests (none)" has no EARS file; −10 changelog entry "#638 feat(community): measure time to first response on outside pull requests (none)" has no claim; −10 changelog entry "#641 feat(tutors)!: move the course tools from JSR and Deno to npm and Node in one step (sbom)" has no claim; −10 changelog entry "#642 feat(themes): add a high-contrast theme (dom, screenshot, axe)" has no claim; −10 claim 6 (logs reader-auth/{courseId,role}) names #320, not between 17.1.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 7 (image-manifest */base) names #541, not between 17.1.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 8 (sbom */node) names #541, not between 17.1.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 9 (network POST /api/live/activity) names #481, not between 17.1.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 10 (persistence */realtime_claim_live_publish) names #481, not between 17.1.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 11 (persistence */realtime_watch) names #481, not between 17.1.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry; −10 claim 12 (network GET /_app/immutable/chunks/\{\{hash\}\}.js) names #478, #481, not between 17.1.0 and 7d5732ae9d121a18cbe99572f0c106100424c241 traces to no changelog entry |
| Change risk | 15 | **0** |  | −3 PR #571 touches 4 hotspots apps/reader/src/hooks.server.ts (4 of the last 6 releases), apps/time/src/hooks.server.ts (4 of the last 6 releases), apps/catalogue/src/hooks.server.ts (3 of the last 6 releases) and 1 more; −10 PR #571 changed Reader, Live, Catalogue, Time, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #573 changed Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #578 changed Shared Packages, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #580 changed Shared Packages, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −5 reader churn 316 lines, above 2× its median of 114 over the last 6 releases; PR #589 is the largest part (171 lines); −10 PR #586 changed Infrastructure but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #569 changed Infrastructure but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −3 PR #593 touches 6 hotspots packages/svelte/utils/i18n/src/messages/fr.ts (4 of the last 6 releases), packages/svelte/utils/i18n/src/messages/es.ts (4 of the last 6 releases), packages/svelte/utils/i18n/src/messages/de.ts (4 of the last 6 releases) and 3 more; −10 PR #595 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −3 PR #575 touches hotspot packages/jsr/tutors-lite/main.ts (3 of the last 6 releases); −10 PR #575 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #598 changed Infrastructure but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #605 changed Reader, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #612 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #606 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #609 changed Shared Packages, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −5 packages/jsr/course-rules/src/mod.ts had 3 authors this release (PR #579, PR #580, PR #589, PR #593, PR #592): no one holds the whole picture (and 1 more file like it, not counted again); −10 PR #592 changed Shared Packages, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #596 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #616 changed Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #619 changed Reader, Live, Catalogue, Time, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −5 packages/jsr/course-rules/src/finding.ts had 3 authors this release (PR #579, PR #589, PR #593, PR #592, PR #618): no one holds the whole picture; −5 packages/jsr/course-rules/src/messages.ts had 3 authors this release (PR #579, PR #589, PR #595, PR #592, PR #618): no one holds the whole picture; −10 PR #618 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #624 changed 14 production lines in packages/svelte/ui-components with 0 test lines (0.00): below 0.2; −3 PR #626 touches 2 hotspots packages/svelte/course/src/course/services/course.svelte.ts (3 of the last 6 releases), packages/svelte/course/src/markdown/services/markdown.svelte.ts (3 of the last 6 releases); −10 PR #627 changed Infrastructure but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −3 PR #635 touches hotspot packages/svelte/utils/i18n/src/messages/ga.ts (3 of the last 6 releases); −10 PR #637 changed Reader, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −10 PR #639 changed Reader, Live, Catalogue, Time, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it; −3 PR #641 touches 2 hotspots packages/jsr/model/src/utils/markdown-utils.ts (3 of the last 6 releases), packages/jsr/create/src/cli.ts (3 of the last 6 releases) |
| Post-deploy history | 5 | not measured |  | needs the last release's post-deploy record: pass --post-deploy <its run dir or report.json> |

_Visual management: never an input to the gate or the exit code. Every deduction names its evidence in confidence.json._

#### Change risk per PR

**Change risk 0 (100 − 258), v17.1.0..7d5732ae9d121a18cbe99572f0c106100424c241: 27 of 44 PRs carry a finding.**

| PR | title | churn | files | hotspots | tests ÷ production | reviewed | first contribution | points | where the points went |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [#618](https://github.com/tutors-sdk/tutors-mono-repo/pull/618) | course-rules: V021 warns when a page reaches outside its learning object's folder | 198 | 13 | 0 | 1.31 | yes |  | **−20** | −5 [packages/jsr/course-rules/src/finding.ts had 3 authors this release (PR #579, PR #589, PR #593, PR #592, PR #618): no one holds the whole picture](https://github.com/tutors-sdk/tutors-mono-repo/pull/618/files#diff-19c1450259a5f83a9ce18fcdbff19c9072b84b9450c9112bf526fb1858588c78); −5 [packages/jsr/course-rules/src/messages.ts had 3 authors this release (PR #579, PR #589, PR #595, PR #592, PR #618): no one holds the whole picture](https://github.com/tutors-sdk/tutors-mono-repo/pull/618/files#diff-058907da28c8a995fdb12ccbc491caf9693edbd3c7c6450b8ff9237068f43226); −10 [PR #618 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/618/files#diff-e87e62cad4d9620b66c90fa51631f42e0f08f5b109a45ebb5b10bbf8d900cd65) |
| [#592](https://github.com/tutors-sdk/tutors-mono-repo/pull/592) | feat(course-rules): rewiring planners, tutors rewire, and validate --plan | 1617 | 27 | 0 | 2.05 | yes |  | **−15** | −5 [packages/jsr/course-rules/src/mod.ts had 3 authors this release (PR #579, PR #580, PR #589, PR #593, PR #592): no one holds the whole picture (and 1 more file like it, not counted again)](https://github.com/tutors-sdk/tutors-mono-repo/pull/592/files#diff-c8a3b2405a1e4d02daf080e3ceb7d954fb32393be4d3b75baba2c77c1856d616); −10 [PR #592 changed Shared Packages, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/592/files#diff-2ac9f030258ef25ea469c8f7640816bd3789bab9bcd342c2ad6595bf45d87f9c) |
| [#571](https://github.com/tutors-sdk/tutors-mono-repo/pull/571) | feat(release): fail fast when a deployment lacks an environment variable or a usable service key (logs, network) | 1254 | 24 | 4 | 1.96 | yes |  | **−13** | −3 [PR #571 touches 4 hotspots apps/reader/src/hooks.server.ts (4 of the last 6 releases), apps/time/src/hooks.server.ts (4 of the last 6 releases), apps/catalogue/src/hooks.server.ts (3 of the last 6 releases) and 1 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/571/files#diff-d6d421ccc99e28b6214f7df730798547515a524700fe6758ff2aaa6b7cdd8856); −10 [PR #571 changed Reader, Live, Catalogue, Time, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/571/files#diff-c5f7478f9ea43955917de963b542918dbd3c74bd2e710935fd2606ee0ce67ecd) |
| [#575](https://github.com/tutors-sdk/tutors-mono-repo/pull/575) | fix(generator): render static builds with bundled templates and report tutors-lite's real version (none) | 375 | 18 | 1 | 0.71 | yes |  | **−13** | −3 [PR #575 touches hotspot packages/jsr/tutors-lite/main.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/575/files#diff-b55bc46dd296ac6e868369322beb79065d754a2f9c80d846dd1f89ec4ad3735e); −10 [PR #575 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/575/files#diff-0f445467b3cec9902bbe35d2b258103c2222ff4247b3ef4db5c5f9e746713f05) |
| [#573](https://github.com/tutors-sdk/tutors-mono-repo/pull/573) | deploy: pin production to 17.1.0 | 30 | 5 | 0 | no production lines | yes |  | **−10** | −10 [PR #573 changed Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/573/files#diff-462bfbca9b703476f3fe4060b6328ae17d503dc2dd0a5e1622e08b29e639af04) |
| [#578](https://github.com/tutors-sdk/tutors-mono-repo/pull/578) | refactor(gen): expose the unpruned course tree | 97 | 6 | 0 | 1.20 | yes |  | **−10** | −10 [PR #578 changed Shared Packages, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/578/files#diff-e0e5989842fab699476d2b93b4bcd90e7227db970de9f2a4690876f9d99b3531) |
| [#580](https://github.com/tutors-sdk/tutors-mono-repo/pull/580) | feat(create): tutors validate on the CLI (sbom) | 660 | 21 | 0 | 2.08 | yes |  | **−10** | −10 [PR #580 changed Shared Packages, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/580/files#diff-2ac9f030258ef25ea469c8f7640816bd3789bab9bcd342c2ad6595bf45d87f9c) |
| [#586](https://github.com/tutors-sdk/tutors-mono-repo/pull/586) | build(deps): bump library/node from `bc0a2af` to `add5c17` | 2 | 1 | 0 | no production lines | yes |  | **−10** | −10 [PR #586 changed Infrastructure but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/586/files#diff-dd2c0eb6ea5cfc6c4bd4eac30934e2d5746747af48fef6da689e85b752f39557) |
| [#569](https://github.com/tutors-sdk/tutors-mono-repo/pull/569) | build(deps): bump grafana/grafana from 11.3.0 to 13.3.0 in /observability/grafana | 2 | 1 | 0 | no production lines | yes |  | **−10** | −10 [PR #569 changed Infrastructure but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/569/files#diff-e7b6c114ef82064ee727e4b82ff224a76afb80501270bfc909d0364cb3152656) |
| [#595](https://github.com/tutors-sdk/tutors-mono-repo/pull/595) | course-rules: --fix renames a stray lab page to a step; flag older-course compatibility | 177 | 8 | 0 | 2.32 | yes |  | **−10** | −10 [PR #595 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/595/files#diff-e87e62cad4d9620b66c90fa51631f42e0f08f5b109a45ebb5b10bbf8d900cd65) |
| [#598](https://github.com/tutors-sdk/tutors-mono-repo/pull/598) | build(deps): bump prom/prometheus from v3.15.1 to v3.16.0 in /observability | 2 | 1 | 0 | no production lines | yes |  | **−10** | −10 [PR #598 changed Infrastructure but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/598/files#diff-f95ce1402fb54670d3727b595ea46df5fe29a671cfc9e2242e65d4fcf5b6b44d) |
| [#605](https://github.com/tutors-sdk/tutors-mono-repo/pull/605) | Build the reader as static files that need no server (sbom) | 541 | 22 | 0 | 1.60 | yes |  | **−10** | −10 [PR #605 changed Reader, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/605/files#diff-87605cd0279aafedbea0e96b6151c9963b8bff3e1c83d32246758a92a83b3109) |
| [#612](https://github.com/tutors-sdk/tutors-mono-repo/pull/612) | feat(create): tutors import reads a Moodle backup or a Common Cartridge | 1105 | 12 | 0 | 2.14 | yes |  | **−10** | −10 [PR #612 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/612/files#diff-449ca968d34e5574e949f752bf7dc4ad0490b8563d894c2f251d430747eb730e) |
| [#606](https://github.com/tutors-sdk/tutors-mono-repo/pull/606) | Build the corpus courses on Windows and compare them with Linux | 391 | 7 | 0 | 33.50 | yes |  | **−10** | −10 [PR #606 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/606/files#diff-deb6abf93a76cd4216475d7f7bd3784c8273664c7ecb1541bc55abaf59516aad) |
| [#609](https://github.com/tutors-sdk/tutors-mono-repo/pull/609) | Compile one tutors program for every target on release | 400 | 15 | 0 | 1.68 | yes |  | **−10** | −10 [PR #609 changed Shared Packages, Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/609/files#diff-5120444e4d184841565d20ffc18b895d7d4d3f1ef63c38671080d41fa47759d9) |
| [#596](https://github.com/tutors-sdk/tutors-mono-repo/pull/596) | perf(gen): rebuild writes only the files and PDF zips that changed (none) | 309 | 4 | 0 | 1.64 | yes |  | **−10** | −10 [PR #596 changed Shared Packages, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/596/files#diff-66f12e85eb5d21ed255d523516d649282b98029d9f7eae2113f3a39a99024878) |
| [#616](https://github.com/tutors-sdk/tutors-mono-repo/pull/616) | build(deps): bump Node to 26.13.1 and the Caddy 2 digest (sbom, image-manifest) | 10 | 4 | 0 | no production lines | yes |  | **−10** | −10 [PR #616 changed Infrastructure, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/616/files#diff-dd2c0eb6ea5cfc6c4bd4eac30934e2d5746747af48fef6da689e85b752f39557) |
| [#619](https://github.com/tutors-sdk/tutors-mono-repo/pull/619) | build(deps): @sveltejs/kit 3.1.1, adapter-node 6.0.1 (pnpm-workspace, lockfile) | 167 | 9 | 0 | no production lines | yes |  | **−10** | −10 [PR #619 changed Reader, Live, Catalogue, Time, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/619/files#diff-c19c016987c6b7d3f8a014d7e4df17402c3557f0741538318a2b573727ddfff4) |
| [#624](https://github.com/tutors-sdk/tutors-mono-repo/pull/624) | Quiet the reader build: ui-navigators declares @sveltejs/kit and a svelte condition; ui-components drops its unused CSS build | 30 | 4 | 0 | 0.00 | yes |  | **−10** | −10 [PR #624 changed 14 production lines in packages/svelte/ui-components with 0 test lines (0.00): below 0.2](https://github.com/tutors-sdk/tutors-mono-repo/pull/624/files#diff-62a96f316fb407966d0b99d6ace7fdf2b2bd15c6223ccf2901421cedba715f90) |
| [#627](https://github.com/tutors-sdk/tutors-mono-repo/pull/627) | build(deps): bump grafana/grafana in /observability | 2 | 1 | 0 | no production lines | yes |  | **−10** | −10 [PR #627 changed Infrastructure but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/627/files#diff-f95ce1402fb54670d3727b595ea46df5fe29a671cfc9e2242e65d4fcf5b6b44d) |
| [#637](https://github.com/tutors-sdk/tutors-mono-repo/pull/637) | feat(a11y): trapFocus and announce in @tutors/a11y (none) | 265 | 6 | 0 | 1.26 | yes |  | **−10** | −10 [PR #637 changed Reader, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/637/files#diff-907f485b11940d5f6128c3770b461bdb6d605f299c93e961240103f454ab6360) |
| [#639](https://github.com/tutors-sdk/tutors-mono-repo/pull/639) | chore(config): share one tsconfig.base.json across the apps and packages | 186 | 14 | 0 | no production lines | yes |  | **−10** | −10 [PR #639 changed Reader, Live, Catalogue, Time, Development but no changelog entry under v7d5732ae9d121a18cbe99572f0c106100424c241 names it](https://github.com/tutors-sdk/tutors-mono-repo/pull/639/files#diff-d66f209fea4714d8c0ef2deb1b536577aff01aba99516c38b88a40137d297856) |
| [#589](https://github.com/tutors-sdk/tutors-mono-repo/pull/589) | Land the merged course-rules stack (#581–#587) on main (sbom) | 7788 | 112 | 0 | 1.27 | yes |  | **−5** | −5 [reader churn 316 lines, above 2× its median of 114 over the last 6 releases; PR #589 is the largest part (171 lines)](https://github.com/tutors-sdk/tutors-mono-repo/pull/589/files#diff-2ea6c6513893a92dd7a8d6ede788516f1791b20b0be0ab5b5daef72d5dbc4d86) |
| [#593](https://github.com/tutors-sdk/tutors-mono-repo/pull/593) | feat(validator): add course validation app (dom, axe, network, headers, sbom) | 2376 | 94 | 6 | 0.66 | yes |  | **−3** | −3 [PR #593 touches 6 hotspots packages/svelte/utils/i18n/src/messages/fr.ts (4 of the last 6 releases), packages/svelte/utils/i18n/src/messages/es.ts (4 of the last 6 releases), packages/svelte/utils/i18n/src/messages/de.ts (4 of the last 6 releases) and 3 more](https://github.com/tutors-sdk/tutors-mono-repo/pull/593/files#diff-6b04260c901911736eca0c9f57d6921cf6ec7c4c4308d209b08bfb4774bc8741) |
| [#626](https://github.com/tutors-sdk/tutors-mono-repo/pull/626) | perf(reader): load the code highlighter only for a course with code | 421 | 11 | 2 | 0.68 | yes |  | **−3** | −3 [PR #626 touches 2 hotspots packages/svelte/course/src/course/services/course.svelte.ts (3 of the last 6 releases), packages/svelte/course/src/markdown/services/markdown.svelte.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/626/files#diff-591289a6032b0ce77d2f793c555ae4b8928975c79841152b88685d84fdb809c6) |
| [#635](https://github.com/tutors-sdk/tutors-mono-repo/pull/635) | fix(i18n): translate the Irish lecturer panel and menu strings (dom) | 77 | 4 | 1 | 2.35 | yes |  | **−3** | −3 [PR #635 touches hotspot packages/svelte/utils/i18n/src/messages/ga.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/635/files#diff-5f5aacba3f6b77bf4d10e89076acf60ce6e8c1e3a032dda72c1b4c9f0b60d692) |
| [#641](https://github.com/tutors-sdk/tutors-mono-repo/pull/641) | feat(tutors)!: move the course tools from JSR and Deno to npm and Node in one step (sbom) | 10044 | 174 | 2 | 8.65 | yes |  | **−3** | −3 [PR #641 touches 2 hotspots packages/jsr/model/src/utils/markdown-utils.ts (3 of the last 6 releases), packages/jsr/create/src/cli.ts (3 of the last 6 releases)](https://github.com/tutors-sdk/tutors-mono-repo/pull/641/files#diff-0bed45cf539797293e19c127f2e5e79381503a0e1365f5bedffd4150035507b1) |
| 17 more | no deductions: #572, #576, #579, #588, #590, #591, #594, #607, #608, #622, #628, #636, #643, #649, #638, #642, #666 | 8059 | 121 |  |  |  |  | 0 |  |

- churn: reader 316 (median 114) ABOVE 2×, catalogue 43 (median 35.5), live 43 (median 26.5), time 43 (median 61)
- hotspots: 47 file(s) changed in 3+ of the last 6 releases; touched this release: apps/reader/src/hooks.server.ts, apps/time/src/hooks.server.ts, apps/catalogue/src/hooks.server.ts, apps/live/src/hooks.server.ts, packages/svelte/utils/i18n/src/messages/fr.ts, packages/svelte/utils/i18n/src/messages/es.ts, packages/svelte/utils/i18n/src/messages/de.ts, packages/svelte/utils/i18n/src/messages/it.ts, packages/svelte/utils/i18n/src/messages/en.ts, packages/svelte/utils/i18n/src/messages/ga.ts, packages/jsr/tutors-lite/main.ts, packages/svelte/course/src/course/services/course.svelte.ts, packages/svelte/course/src/markdown/services/markdown.svelte.ts, packages/jsr/model/src/utils/markdown-utils.ts, packages/jsr/create/src/cli.ts
- ownership: packages/jsr/course-rules/src/finding.ts (3 authors), packages/jsr/course-rules/src/messages.ts (3 authors), packages/jsr/course-rules/src/mod.ts (3 authors), packages/jsr/course-rules/src/validate.ts (3 authors)
- orphans: 21 diff(s) with no changelog entry (pnpm release:changelog --json); entries not measured (CHANGELOG.md at 7d5732ae9d121a18cbe99572f0c106100424c241 has no "### v7d5732ae9d121a18cbe99572f0c106100424c241" entries under a product section)
- tests: apps/catalogue 36.41, apps/live 36.41, apps/reader 17.11, apps/time 36.41, apps/validator 1.21, packages/jsr-forward 132.30, packages/jsr/course-rules 3.45, packages/jsr/create 6.18, packages/jsr/gen 9.97, packages/jsr/model 1323.00, packages/jsr/tutors 661.50, packages/jsr/tutors-cli 20.50, packages/jsr/tutors-lite 130.09, packages/npm 23.84, packages/svelte/app-config 4.64, packages/svelte/course 2.16, packages/svelte/quiz 10.19, packages/svelte/themes 0.39, packages/svelte/ui-components 2.27, packages/svelte/ui-navigators 189.67, packages/svelte/ui-primitives 189.67, packages/svelte/utils 5.28
- reviews: 44 approved, 0 not
- dependencies: no major bump; 45 new direct dependencies (@marp-team/marp-core, @marp-team/marp-core, @mdit/plugin-katex, @opentelemetry/api, @prometheus-io/client, …)

Not measured: orphan entries (a changelog entry with no diff) (CHANGELOG.md at 7d5732ae9d121a18cbe99572f0c106100424c241 has no "### v7d5732ae9d121a18cbe99572f0c106100424c241" entries under a product section).

_Contributor lines are for trends and glances, never for reviewing people: a first contribution is a fact and costs nothing on its own. Every deduction, with the PR, the file and the link, is in changes.json._

2026-12-12T17:51:54.610Z — exit code **0**

| step | result | report |
| --- | --- | --- |
| release | FAIL |  |

<details><summary>release: FAIL</summary>

## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:17.1.0` | `quay.io/tutors-sdk/tutors-reader:sha-7d5732a` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:17.1.0` | `quay.io/tutors-sdk/tutors-catalogue:sha-7d5732a` |
| live | `quay.io/tutors-sdk/tutors-live:17.1.0` | `quay.io/tutors-sdk/tutors-live:sha-7d5732a` |
| time | `quay.io/tutors-sdk/tutors-time:17.1.0` | `quay.io/tutors-sdk/tutors-time:sha-7d5732a` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:84aa66d82a6482006b0c92ed6db363ca244c5afea3d5673806560371e062f5c3` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:ecd1bc8f84d08a2b17a675e03cb74016391a3820307742881d0c03d4de741506` · rev `7d5732ae9d12` · version `sha-7d5732a` |
| catalogue image | `sha256:ecd47ce9b7cc160b8a913a31309e3b2aa637933988569d6aaedab3ae5fe78361` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:8b9c5107fd33ba989fd4f17d4c3625ec38bc8e9df08afa02294ece0b8db65712` · rev `7d5732ae9d12` · version `sha-7d5732a` |
| live image | `sha256:ca80e0e78a9b225b297ce4ccee1825204cd8fd501f3784829680ac4c0e49a6f9` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:44c21a884531f9ae009ab4eb751698a95f937d66b5720a5a67eddb5e36a221d7` · rev `7d5732ae9d12` · version `sha-7d5732a` |
| time image | `sha256:786e81c15a7a9537d71845df7e46efe49e3706df3c27656ee7d8072ada164b90` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:1dee7189ae1ba5418229848979d94aeb8e5547eb6f97cbad19d555660be122e9` · rev `7d5732ae9d12` · version `sha-7d5732a` |

- 198 unclaimed diff(s)
- 8 claim(s) matched nothing and should be removed from the changelog
- A/A consulted: clean at 2026-12-12T17:19:49.534Z
- In-run A/A (a to a2, 1 run, dom, network, console, headers, axe, focus; 6 journey(s)): 7 difference(s); 20 of this run's 226 a/b difference(s) also seen a to a2 (noise by measurement). Reported, never gates.
  - `dom` `replay:note-02`: replay:note-02: semantic DOM differs (+0 −62 lines at line 1)
  - `network` `GET {{course}}/tutors.json`: replay:talk-01: GET {{course}}/tutors.json requested 1× on a, 2× on a2
  - `network` `GET /_app/immutable/assets/1.{{hash}}.css`: replay:note-01: request no longer made on a2: GET /_app/immutable/assets/1.{{hash}}.css
  - `network` `GET /_app/immutable/chunks/{{hash}}.js`: replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 40× on a2
  - `network` `GET /_app/immutable/nodes/1.{{hash}}.js`: replay:note-01: request no longer made on a2: GET /_app/immutable/nodes/1.{{hash}}.js
  - `network` `GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100`: replay:note-01: request no longer made on a2: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100
  - `network` `GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100`: replay:note-02: request no longer made on a2: GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100

### 198 unclaimed differences, 19 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `sbom` package bumped (19 packages: `apt`, `bsdutils`, `dompurify`, `libapt-pkg6.0`, `libblkid1`, `libc-bin`, `libc6`, `libmount1` and 11 more) | 76 | reader, catalogue, live, time | — | reader: package bumped: apt 2.6.1 → 2.6.2 |
| `dom` semantic DOM differs (+# −# lines at line #) | 49 | reader, catalogue, live, time | 41: `catalogue:home`, `live-auth:rule-0589-courses`, `live-auth:rule-0589-students`, `live:home`, `reader-auth:course`, `reader-auth:rule-0582-course` and 35 more | reader:home: semantic DOM differs (+2 −0 lines at line 23) |
| `network` new request on b: GET /actor | 14 | reader, live | 14: `live-auth:rule-0589-courses`, `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark` and 8 more | reader-auth:sign-in: new request on b: GET /actor |
| `network` request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=# | 9 | reader | 9: `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader-auth:rule-0587-calendar-assessments`, `reader-auth:rule-0588-lecturer-locked` and 3 more | reader-auth:rule-0588-lecturer-locked: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `focus` keyboard order changed (# stops on a, # on b) | 7 | reader, catalogue, live | 7: `catalogue:home`, `live-auth:rule-0589-courses`, `live-auth:rule-0589-students`, `live:home`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again` and 1 more | reader:home: keyboard order changed (12 stops on a, 12 on b) |
| `network` request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=# | 7 | reader | 7: `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0587-calendar-assessments`, `reader-auth:rule-0588-lecturer-locked`, `reader-auth:rule-0588-student-hidden` and 1 more | reader-auth:rule-0588-lecturer-locked: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 7 | reader, catalogue, live | 7: `catalogue:home`, `live-auth:rule-0589-courses`, `live-auth:rule-0589-students`, `live:home`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again` and 1 more | reader:home: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `network` new request on b: GET {{asset}} (2 routes: `GET /_app/immutable/assets/24.{{hash}}.css`, `GET /_app/immutable/nodes/24.{{hash}}.js`) | 6 | reader | 3: `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader:home` | reader:home: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` request no longer made on b: GET {{asset}} (2 routes: `GET /_app/immutable/assets/23.{{hash}}.css`, `GET /_app/immutable/nodes/23.{{hash}}.js`) | 6 | reader | 3: `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader:home` | reader:home: request no longer made on b: GET /_app/immutable/assets/23.{{hash}}.css |
| `network` request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=# | 4 | reader, live | 4: `live-auth:rule-0589-courses`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:sign-in` | reader-auth:sign-in: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=# | 4 | reader, live | 4: `live-auth:rule-0589-courses`, `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu` | reader-auth:course: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` request no longer made on b: GET /course/localhost:#/__data.json?x-sveltekit-invalidated=# | 2 | reader | 2: `reader:course`, `reader:search` | reader:course: request no longer made on b: GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100 |
| `logs` info-level lines (1 field: `info`) | 1 | reader | — | reader: info-level lines: 62 on a, 31 on b |
| `metrics` http_request_duration_seconds_count moved by # on a and # on b under the same traffic | 1 | reader | — | reader: http_request_duration_seconds_count moved by 62 on a and 31 on b under the same traffic |
| `metrics` http_requests_total moved by # on a and # on b under the same traffic | 1 | reader | — | reader: http_requests_total moved by 62 on a and 31 on b under the same traffic |
| `network` request no longer made on b: GET /__data.json?x-sveltekit-trailing-slash=#&x-sveltekit-invalidated=# | 1 | reader | 1: `reader:home` | reader:home: request no longer made on b: GET /__data.json?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=100 |
| `network` request no longer made on b: GET /course/reference-course/__data.json?x-sveltekit-invalidated=# | 1 | reader | 1: `reference:course` | reference:course: request no longer made on b: GET /course/reference-course/__data.json?x-sveltekit-invalidated=100 |
| `network` request no longer made on b: GET /lab/harness-fixture/unit-#/topic-#/book-lab-#/__data.json?x-sveltekit-invalidated=# | 1 | live | 1: `live-auth:rule-0589-courses` | live-auth:rule-0589-courses: request no longer made on b: GET /lab/harness-fixture/unit-1/topic-01/book-lab-01/__data.json?x-sveltekit-invalidated=100 |
| `network` request no longer made on b: GET /note/reference-course/topic-#-reference/note-#/__data.json?x-sveltekit-invalidated=# | 1 | reader | 1: `reference:note` | reference:note: request no longer made on b: GET /note/reference-course/topic-07-reference/note-1/__data.json?x-sveltekit-invalidated=100 |

Moved together on the same pages, so likely one change each:

- `dom`, `network` on 13 pages (42 differences): `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0588-lecturer-locked` and 7 more
- `dom`, `focus`, `network`, `screenshot` on 4 pages (38 differences): `live-auth:rule-0589-courses`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader:home`
- `dom`, `focus`, `screenshot` on 3 pages (12 differences): `catalogue:home`, `live-auth:rule-0589-students`, `live:home`

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0586-private-course`: Rule 0586 (exercises 0011, 0267): 21 differences in dom, focus, network, screenshot
- `rule-0589-live`: Rule 0589 (exercises 0330, 0335): 12 differences in dom, focus, network, screenshot
- `rule-0588-content-lock`: Rule 0588 (exercises 0052, 0053, 0054): 11 differences in dom, network
- `rule-0582-signed-in-lab`: Rule 0582 (exercises 0011, 0250, 0252, 0260, 0303, 0330): 7 differences in dom, network
- `rule-0584-quiz-notebook-talk`: Rule 0584 (exercises 0047, 0049, 0050): 6 differences in dom, network
- `rule-0585-preferences`: Rule 0585 (exercises 0037, 0038, 0039): 6 differences in dom, network
- `rule-0583-presence`: Rule 0583 (exercises 0046, 0064, 0280): 4 differences in dom, network
- `rule-0587-calendar-llm`: Rule 0587 (exercises 0042, 0284): 4 differences in dom, network
- `rule-0591-time-labs`: Rule 0591 (exercises 0319): 4 differences in dom
- `rule-0592-whiteboard`: Rule 0592 (exercises 0275, 0276): 4 differences in dom, network
- `rule-0590-time-calendar`: Rule 0590 (exercises 0319): 3 differences in dom

### Unclaimed differences (198)

| artefact | scope | what changed |
|---|---|---|
| `dom` | `reader:home` | reader:home: semantic DOM differs (+2 −0 lines at line 23) |
| `dom` | `reader:home` | reader:home: semantic DOM differs (+1 −1 lines at line 64) |
| `dom` | `reader:course` | reader:course: semantic DOM differs (+1 −1 lines at line 49) |
| `dom` | `reader:topic` | reader:topic: semantic DOM differs (+1 −1 lines at line 67) |
| `dom` | `reader:lab-step` | reader:lab-step: semantic DOM differs (+1 −1 lines at line 86) |
| `dom` | `reader:lab-step-2` | reader:lab-step-2: semantic DOM differs (+1 −1 lines at line 80) |
| `dom` | `reader:search` | reader:search: semantic DOM differs (+1 −1 lines at line 99) |
| `dom` | `reader:search-results` | reader:search-results: semantic DOM differs (+1 −1 lines at line 69) |
| `dom` | `catalogue:home` | catalogue:home: semantic DOM differs (+2 −0 lines at line 22) |
| `dom` | `catalogue:home` | catalogue:home: semantic DOM differs (+1 −1 lines at line 48) |
| `dom` | `live:home` | live:home: semantic DOM differs (+2 −0 lines at line 22) |
| `dom` | `live:home` | live:home: semantic DOM differs (+1 −1 lines at line 44) |
| `dom` | `reader-auth:course` | reader-auth:course: semantic DOM differs (+1 −1 lines at line 56) |
| `dom` | `reader-auth:topic` | reader-auth:topic: semantic DOM differs (+1 −1 lines at line 74) |
| `dom` | `reference:course` | reference:course: semantic DOM differs (+1 −1 lines at line 113) |
| `dom` | `reference:topic` | reference:topic: semantic DOM differs (+1 −1 lines at line 147) |
| `dom` | `reference:lab` | reference:lab: semantic DOM differs (+1 −1 lines at line 100) |
| `dom` | `reference:note` | reference:note: semantic DOM differs (+1 −1 lines at line 163) |
| `dom` | `reader-auth:rule-0588-lecturer-locked` | reader-auth:rule-0588-lecturer-locked: semantic DOM differs (+1 −1 lines at line 61) |
| `dom` | `reader-auth:rule-0588-student-hidden` | reader-auth:rule-0588-student-hidden: semantic DOM differs (+1 −1 lines at line 51) |
| `dom` | `reader-auth:rule-0588-student-locked-card` | reader-auth:rule-0588-student-locked-card: semantic DOM differs (+1 −1 lines at line 56) |
| `dom` | `live-auth:rule-0589-courses` | live-auth:rule-0589-courses: semantic DOM differs (+2 −0 lines at line 22) |
| `dom` | `live-auth:rule-0589-courses` | live-auth:rule-0589-courses: semantic DOM differs (+1 −1 lines at line 49) |
| `dom` | `live-auth:rule-0589-students` | live-auth:rule-0589-students: semantic DOM differs (+2 −0 lines at line 22) |
| `dom` | `live-auth:rule-0589-students` | live-auth:rule-0589-students: semantic DOM differs (+1 −1 lines at line 51) |
| `dom` | `time-auth:rule-0590-medians` | time-auth:rule-0590-medians: semantic DOM differs (+1 −1 lines at line 131) |
| `dom` | `time-auth:rule-0590-calendar-byweek` | time-auth:rule-0590-calendar-byweek: semantic DOM differs (+1 −1 lines at line 87) |
| `dom` | `time-auth:rule-0590-calendar-byday` | time-auth:rule-0590-calendar-byday: semantic DOM differs (+1 −1 lines at line 105) |
| `dom` | `time-auth:rule-0591-lab-bylab` | time-auth:rule-0591-lab-bylab: semantic DOM differs (+1 −1 lines at line 102) |
| `dom` | `time-auth:rule-0591-lab-bystep` | time-auth:rule-0591-lab-bystep: semantic DOM differs (+1 −1 lines at line 106) |
| `dom` | `time-auth:rule-0591-learning-records` | time-auth:rule-0591-learning-records: semantic DOM differs (+1 −1 lines at line 98) |
| `dom` | `time-auth:rule-0591-student` | time-auth:rule-0591-student: semantic DOM differs (+1 −1 lines at line 157) |
| `dom` | `reader-auth:rule-0582-course` | reader-auth:rule-0582-course: semantic DOM differs (+1 −1 lines at line 56) |
| `dom` | `reader-auth:rule-0582-lab-step` | reader-auth:rule-0582-lab-step: semantic DOM differs (+1 −1 lines at line 93) |
| `dom` | `reader-auth:rule-0582-lab-step-2` | reader-auth:rule-0582-lab-step-2: semantic DOM differs (+1 −1 lines at line 87) |
| `dom` | `reader-auth:rule-0582-lab-step-back` | reader-auth:rule-0582-lab-step-back: semantic DOM differs (+1 −1 lines at line 93) |
| `dom` | `reader-auth:rule-0583-profile-menu` | reader-auth:rule-0583-profile-menu: semantic DOM differs (+1 −1 lines at line 56) |
| `dom` | `reader-auth:rule-0584-talk-slide-2` | reader-auth:rule-0584-talk-slide-2: semantic DOM differs (+1 −1 lines at line 69) |
| `dom` | `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: semantic DOM differs (+1 −1 lines at line 74) |
| `dom` | `reader-auth:rule-0584-quiz-results` | reader-auth:rule-0584-quiz-results: semantic DOM differs (+1 −1 lines at line 82) |
| `dom` | `reader-auth:rule-0585-course-dark` | reader-auth:rule-0585-course-dark: semantic DOM differs (+1 −1 lines at line 57) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −1 lines at line 57) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: semantic DOM differs (+1 −0 lines at line 76) |
| `dom` | `reader-auth:rule-0586-turned-away` | reader-auth:rule-0586-turned-away: semantic DOM differs (+2 −0 lines at line 24) |
| `dom` | `reader-auth:rule-0586-turned-away` | reader-auth:rule-0586-turned-away: semantic DOM differs (+1 −1 lines at line 69) |
| `dom` | `reader-auth:rule-0586-turned-away-again` | reader-auth:rule-0586-turned-away-again: semantic DOM differs (+2 −0 lines at line 24) |
| `dom` | `reader-auth:rule-0586-turned-away-again` | reader-auth:rule-0586-turned-away-again: semantic DOM differs (+1 −1 lines at line 69) |
| `dom` | `reader-auth:rule-0587-llm` | reader-auth:rule-0587-llm: semantic DOM differs (+1 −1 lines at line 87) |
| `dom` | `reader-auth:rule-0592-stroke-saved` | reader-auth:rule-0592-stroke-saved: semantic DOM differs (+1 −1 lines at line 65) |
| `screenshot` | `reader:home` | reader:home: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `catalogue:home` | catalogue:home: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `live:home` | live:home: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `live-auth:rule-0589-courses` | live-auth:rule-0589-courses: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `live-auth:rule-0589-students` | live-auth:rule-0589-students: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0586-turned-away` | reader-auth:rule-0586-turned-away: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0586-turned-away-again` | reader-auth:rule-0586-turned-away-again: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `network` | `GET /__data.json?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=100` | reader:home: request no longer made on b: GET /__data.json?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | reader:home: request no longer made on b: GET /_app/immutable/assets/23.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | reader:home: request no longer made on b: GET /_app/immutable/nodes/23.{{hash}}.js |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | reader:home: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | reader:home: new request on b: GET /_app/immutable/nodes/24.{{hash}}.js |
| `network` | `GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100` | reader:course: request no longer made on b: GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100` | reader:search: request no longer made on b: GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | reader-auth:sign-in: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /actor` | reader-auth:sign-in: new request on b: GET /actor |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | reader-auth:course: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:course: new request on b: GET /actor |
| `network` | `GET /course/reference-course/__data.json?x-sveltekit-invalidated=100` | reference:course: request no longer made on b: GET /course/reference-course/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /note/reference-course/topic-07-reference/note-1/__data.json?x-sveltekit-invalidated=100` | reference:note: request no longer made on b: GET /note/reference-course/topic-07-reference/note-1/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0588-lecturer-locked: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0588-lecturer-locked: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0588-lecturer-locked: new request on b: GET /actor |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0588-student-hidden: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0588-student-hidden: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0588-student-hidden: new request on b: GET /actor |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0588-student-locked-card: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0588-student-locked-card: new request on b: GET /actor |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | live-auth:rule-0589-courses: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | live-auth:rule-0589-courses: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /lab/harness-fixture/unit-1/topic-01/book-lab-01/__data.json?x-sveltekit-invalidated=100` | live-auth:rule-0589-courses: request no longer made on b: GET /lab/harness-fixture/unit-1/topic-01/book-lab-01/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | live-auth:rule-0589-courses: new request on b: GET /actor |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0582-course: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0582-course: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0582-course: new request on b: GET /actor |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0583-profile-menu: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0583-profile-menu: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0583-profile-menu: new request on b: GET /actor |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0584-talk-slide-2: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0584-talk-slide-2: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0584-talk-slide-2: new request on b: GET /actor |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0585-course-dark: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0585-course-dark: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0585-course-dark: new request on b: GET /actor |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | reader-auth:rule-0586-turned-away: request no longer made on b: GET /_app/immutable/assets/23.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | reader-auth:rule-0586-turned-away: request no longer made on b: GET /_app/immutable/nodes/23.{{hash}}.js |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0586-turned-away: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0586-turned-away: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | reader-auth:rule-0586-turned-away: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | reader-auth:rule-0586-turned-away: new request on b: GET /_app/immutable/nodes/24.{{hash}}.js |
| `network` | `GET /actor` | reader-auth:rule-0586-turned-away: new request on b: GET /actor |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | reader-auth:rule-0586-turned-away-again: request no longer made on b: GET /_app/immutable/assets/23.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | reader-auth:rule-0586-turned-away-again: request no longer made on b: GET /_app/immutable/nodes/23.{{hash}}.js |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0586-turned-away-again: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | reader-auth:rule-0586-turned-away-again: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | reader-auth:rule-0586-turned-away-again: new request on b: GET /_app/immutable/nodes/24.{{hash}}.js |
| `network` | `GET /actor` | reader-auth:rule-0586-turned-away-again: new request on b: GET /actor |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0587-calendar-assessments: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0587-calendar-assessments: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0587-calendar-assessments: new request on b: GET /actor |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0592-stroke-saved: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0592-stroke-saved: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0592-stroke-saved: new request on b: GET /actor |
| `metrics` | `reader/http_request_duration_seconds_count` | reader: http_request_duration_seconds_count moved by 62 on a and 31 on b under the same traffic |
| `metrics` | `reader/http_requests_total` | reader: http_requests_total moved by 62 on a and 31 on b under the same traffic |
| `logs` | `reader/info` | reader: info-level lines: 62 on a, 31 on b |
| `focus` | `reader:home` | reader:home: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `catalogue:home` | catalogue:home: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `live:home` | live:home: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `live-auth:rule-0589-courses` | live-auth:rule-0589-courses: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `live-auth:rule-0589-students` | live-auth:rule-0589-students: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `reader-auth:rule-0586-turned-away` | reader-auth:rule-0586-turned-away: keyboard order changed (12 stops on a, 12 on b) |
| `focus` | `reader-auth:rule-0586-turned-away-again` | reader-auth:rule-0586-turned-away-again: keyboard order changed (12 stops on a, 12 on b) |
| `sbom` | `reader/apt` | reader: package bumped: apt 2.6.1 → 2.6.2 |
| `sbom` | `reader/bsdutils` | reader: package bumped: bsdutils 1:2.38.1-5+deb12u3 → 1:2.38.1-5+deb12u4 |
| `sbom` | `reader/dompurify` | reader: package bumped: dompurify 3.4.17 → 3.5.1 |
| `sbom` | `reader/libapt-pkg6.0` | reader: package bumped: libapt-pkg6.0 2.6.1 → 2.6.2 |
| `sbom` | `reader/libblkid1` | reader: package bumped: libblkid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/libc-bin` | reader: package bumped: libc-bin 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| `sbom` | `reader/libc6` | reader: package bumped: libc6 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| `sbom` | `reader/libmount1` | reader: package bumped: libmount1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/libpam-modules` | reader: package bumped: libpam-modules 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `reader/libpam-modules-bin` | reader: package bumped: libpam-modules-bin 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `reader/libpam-runtime` | reader: package bumped: libpam-runtime 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `reader/libpam0g` | reader: package bumped: libpam0g 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `reader/libsmartcols1` | reader: package bumped: libsmartcols1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/libuuid1` | reader: package bumped: libuuid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/libzstd1` | reader: package bumped: libzstd1 1.5.4+dfsg2-5 → 1.5.4+dfsg2-5+deb12u1 |
| `sbom` | `reader/mount` | reader: package bumped: mount 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/util-linux` | reader: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/util-linux-extra` | reader: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/zlib1g` | reader: package bumped: zlib1g 1:1.2.13.dfsg-1 → 1:1.2.13.dfsg-1+deb12u1 |
| `sbom` | `catalogue/apt` | catalogue: package bumped: apt 2.6.1 → 2.6.2 |
| `sbom` | `catalogue/bsdutils` | catalogue: package bumped: bsdutils 1:2.38.1-5+deb12u3 → 1:2.38.1-5+deb12u4 |
| `sbom` | `catalogue/dompurify` | catalogue: package bumped: dompurify 3.4.17 → 3.5.1 |
| `sbom` | `catalogue/libapt-pkg6.0` | catalogue: package bumped: libapt-pkg6.0 2.6.1 → 2.6.2 |
| `sbom` | `catalogue/libblkid1` | catalogue: package bumped: libblkid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/libc-bin` | catalogue: package bumped: libc-bin 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| `sbom` | `catalogue/libc6` | catalogue: package bumped: libc6 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| `sbom` | `catalogue/libmount1` | catalogue: package bumped: libmount1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/libpam-modules` | catalogue: package bumped: libpam-modules 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `catalogue/libpam-modules-bin` | catalogue: package bumped: libpam-modules-bin 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `catalogue/libpam-runtime` | catalogue: package bumped: libpam-runtime 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `catalogue/libpam0g` | catalogue: package bumped: libpam0g 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `catalogue/libsmartcols1` | catalogue: package bumped: libsmartcols1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/libuuid1` | catalogue: package bumped: libuuid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/libzstd1` | catalogue: package bumped: libzstd1 1.5.4+dfsg2-5 → 1.5.4+dfsg2-5+deb12u1 |
| `sbom` | `catalogue/mount` | catalogue: package bumped: mount 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/util-linux` | catalogue: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/util-linux-extra` | catalogue: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/zlib1g` | catalogue: package bumped: zlib1g 1:1.2.13.dfsg-1 → 1:1.2.13.dfsg-1+deb12u1 |
| `sbom` | `live/apt` | live: package bumped: apt 2.6.1 → 2.6.2 |
| `sbom` | `live/bsdutils` | live: package bumped: bsdutils 1:2.38.1-5+deb12u3 → 1:2.38.1-5+deb12u4 |
| `sbom` | `live/dompurify` | live: package bumped: dompurify 3.4.17 → 3.5.1 |
| `sbom` | `live/libapt-pkg6.0` | live: package bumped: libapt-pkg6.0 2.6.1 → 2.6.2 |
| `sbom` | `live/libblkid1` | live: package bumped: libblkid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/libc-bin` | live: package bumped: libc-bin 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| `sbom` | `live/libc6` | live: package bumped: libc6 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| `sbom` | `live/libmount1` | live: package bumped: libmount1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/libpam-modules` | live: package bumped: libpam-modules 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `live/libpam-modules-bin` | live: package bumped: libpam-modules-bin 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `live/libpam-runtime` | live: package bumped: libpam-runtime 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `live/libpam0g` | live: package bumped: libpam0g 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `live/libsmartcols1` | live: package bumped: libsmartcols1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/libuuid1` | live: package bumped: libuuid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/libzstd1` | live: package bumped: libzstd1 1.5.4+dfsg2-5 → 1.5.4+dfsg2-5+deb12u1 |
| `sbom` | `live/mount` | live: package bumped: mount 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/util-linux` | live: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/util-linux-extra` | live: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/zlib1g` | live: package bumped: zlib1g 1:1.2.13.dfsg-1 → 1:1.2.13.dfsg-1+deb12u1 |
| `sbom` | `time/apt` | time: package bumped: apt 2.6.1 → 2.6.2 |
| `sbom` | `time/bsdutils` | time: package bumped: bsdutils 1:2.38.1-5+deb12u3 → 1:2.38.1-5+deb12u4 |
| `sbom` | `time/dompurify` | time: package bumped: dompurify 3.4.17 → 3.5.1 |
| `sbom` | `time/libapt-pkg6.0` | time: package bumped: libapt-pkg6.0 2.6.1 → 2.6.2 |
| `sbom` | `time/libblkid1` | time: package bumped: libblkid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/libc-bin` | time: package bumped: libc-bin 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| `sbom` | `time/libc6` | time: package bumped: libc6 2.36-9+deb12u14 → 2.36-9+deb12u15 |
| `sbom` | `time/libmount1` | time: package bumped: libmount1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/libpam-modules` | time: package bumped: libpam-modules 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `time/libpam-modules-bin` | time: package bumped: libpam-modules-bin 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `time/libpam-runtime` | time: package bumped: libpam-runtime 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `time/libpam0g` | time: package bumped: libpam0g 1.5.2-6+deb12u2 → 1.5.2-6+deb12u3 |
| `sbom` | `time/libsmartcols1` | time: package bumped: libsmartcols1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/libuuid1` | time: package bumped: libuuid1 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/libzstd1` | time: package bumped: libzstd1 1.5.4+dfsg2-5 → 1.5.4+dfsg2-5+deb12u1 |
| `sbom` | `time/mount` | time: package bumped: mount 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/util-linux` | time: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/util-linux-extra` | time: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/zlib1g` | time: package bumped: zlib1g 1:1.2.13.dfsg-1 → 1:1.2.13.dfsg-1+deb12u1 |

<details><summary>Detail of 63 difference(s)</summary>

`dom` `reader:home`

```
     - link "Time ↗":
       - /url: https://time.tutors.dev
+    - link "Validator ↗":
+      - /url: https://validator.tutors.dev
     - link "Create":
       - /url: /create
```

`dom` `reader:home`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader:course`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader:topic`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader:lab-step`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader:lab-step-2`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader:search`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader:search-results`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `catalogue:home`

```
     - link "Time ↗":
       - /url: https://time.tutors.dev
+    - link "Validator ↗":
+      - /url: https://validator.tutors.dev
     - link "Create":
       - /url: https://tutors.dev/create
```

`dom` `catalogue:home`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `live:home`

```
     - link "Time ↗":
       - /url: https://time.tutors.dev
+    - link "Validator ↗":
+      - /url: https://validator.tutors.dev
     - link "Create":
       - /url: https://tutors.dev/create
```

`dom` `live:home`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader-auth:course`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader-auth:topic`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reference:course`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reference:topic`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reference:lab`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reference:note`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader-auth:rule-0588-lecturer-locked`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

`dom` `reader-auth:rule-0588-student-hidden`

```
     - text: An
     - link "Open Learning Web Toolkit":
-      - /url: /course/tutors-reference-manual
+      - /url: https://tutors.dev/course/tutors-reference-manual
     - text: ": Explore"
     - link "What’s New in Tutors":
```

… and 43 more in report.json.

</details>

Claim each one in the release's `claims.yaml` with the Rule or changelog entry that intends it, or fix it.

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | holds |
| catalogue | 1 finding (1 on production too) | holds | holds |
| live | 1 finding (1 on production too) | holds | holds |
| time | 1 finding (1 on production too) | holds | holds |

### Informing (57; 57 unclaimed): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

| engine | scope | what it found | level | claimed by |
|---|---|---|---|---|
| `image-hardening` | `reader/unrecorded-base` | reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `catalogue/unrecorded-base` | catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `live/unrecorded-base` | live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `time/unrecorded-base` | time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `asset-graph` | `reader` | reader: the asset graph changed: 182 → 185 immutable requests (JS 151 → 154, CSS 31 → 31), 1.7 MB → 1.0 MB; 7 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `catalogue` | catalogue: the asset graph changed: 19 → 19 immutable requests (JS 15 → 15, CSS 4 → 4), 528 KB → 313 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live` | live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 539 KB → 324 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reader-auth` | reader-auth: the asset graph changed: 1219 → 1253 immutable requests (JS 1046 → 1080, CSS 173 → 173), 12.8 MB → 10.1 MB; 22 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reference` | reference: the asset graph changed: 129 → 133 immutable requests (JS 107 → 111, CSS 22 → 22), 1.2 MB → 1.2 MB; 2 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live-auth` | live-auth: the asset graph changed: 187 → 190 immutable requests (JS 157 → 160, CSS 30 → 30), 2.1 MB → 1.3 MB; 1 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `time-auth` | time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 5.1 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /_app/immutable/chunks/{{hash}}.js` | replay:topic-02: GET /_app/immutable/chunks/{{hash}}.js requested 44× on a, 46× on b | no date set | unclaimed |
| `replay` | `replay:topic-02 GET {{course}}/tutors.json` | replay:topic-02: new request on b: GET {{course}}/tutors.json | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /_app/immutable/assets/1.{{hash}}.css` | replay:topic-02: new request on b: GET /_app/immutable/assets/1.{{hash}}.css | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:topic-02: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /_app/immutable/assets/1.{{hash}}.css` | replay:talk-01: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:talk-01: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /talk/localhost:8080/unit-1/topic-01/talk-01/__data.json?x-sveltekit-invalidated=100` | replay:talk-01: request no longer made on b: GET /talk/localhost:8080/unit-1/topic-01/talk-01/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100` | replay:talk-01: request no longer made on b: GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:note-01 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b | no date set | unclaimed |
| `replay` | `replay:note-01 GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100` | replay:note-01: request no longer made on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-02: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100` | replay:note-02: request no longer made on b: GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET /_app/immutable/chunks/{{hash}}.js` | replay:lab-02-step-03: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET /lab/localhost:8080/unit-1/topic-02/book-lab-01/Step-03/__data.json?x-sveltekit-invalidated=100` | replay:lab-02-step-03: request no longer made on b: GET /lab/localhost:8080/unit-1/topic-02/book-lab-01/Step-03/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /_app/immutable/chunks/{{hash}}.js` | replay:missing-topic: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 46× on b | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /topic/localhost:8080/unit-1/no-such-topic/__data.json?x-sveltekit-invalidated=100` | replay:missing-topic: request no longer made on b: GET /topic/localhost:8080/unit-1/no-such-topic/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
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
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Claimed differences (28)

| artefact | scope | claimed by |
|---|---|---|
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: moving learning events from browser Realtime to the reader's server adds one immutable chunk on reference:course and reference:note (#478, #481) |
| `image-manifest` | `reader/base` | Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541) |
| `sbom` | `reader/node` | Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541) |
| `image-manifest` | `catalogue/base` | Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541) |
| `sbom` | `catalogue/node` | Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541) |
| `image-manifest` | `live/base` | Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541) |
| `sbom` | `live/node` | Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541) |
| `image-manifest` | `time/base` | Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541) |
| `sbom` | `time/node` | Rule 0667: Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. — Rule 0667: the Node base image is pinned by digest, node 22.23.3 -> 22.23.4 in every image (PR #541) |

### Claim hygiene

11 claim(s) cover 28 failing hunk(s): 2.55 hunk(s) per claim, at most 20 under one claim (flagged above 10).

| artefact | scope | hunks | flag |
|---|---|---|---|
| `network` | `GET /_app/immutable/chunks/\{\{hash\}\}.js` | 20 | covers more than 10 hunks |

A claim states that a difference is intended. One that covers many hunks, or everything, has stopped saying which. Split it, or explain it in the reason.

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 329.5 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 131 advisories, db built 2026-12-12T06:22:59Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 100 advisories, db built 2026-12-12T06:22:59Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 288.7 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 131 advisories, db built 2026-12-12T06:22:59Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 100 advisories, db built 2026-12-12T06:22:59Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 289.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 131 advisories, db built 2026-12-12T06:22:59Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 100 advisories, db built 2026-12-12T06:22:59Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 293.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 131 advisories, db built 2026-12-12T06:22:59Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 100 advisories, db built 2026-12-12T06:22:59Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 1.45 ms | 2.77 ms |
| b | 600 | 0 | 0 | 1.41 ms | 2.44 ms |

<details><summary>Informational (206)</summary>

- `timing` journey rule-0583-presence median 4838ms → 10911ms but not significant (p=0.210, +126%, n=5/5; smallest slowdown 5/5 runs could detect: about 258%)
- `timing` journey rule-0585-preferences median 7564ms → 12126ms but not significant (p=0.210, +60%, n=5/5; smallest slowdown 5/5 runs could detect: about 89%)
- `timing` journey rule-0587-calendar-llm median 4558ms → 11683ms but not significant (p=0.210, +156%, n=5/5; smallest slowdown 5/5 runs could detect: about 173%)
- `vulns` reader: CVE-2024-22365 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2025-6020 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-109518 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-115819 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-121758 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123828 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123829 (Low) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123862 (Low) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123863 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123864 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123865 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123866 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123867 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123868 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123871 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123872 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123874 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123875 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-123877 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-124851 (Low) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-126051 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-126765 (Low) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-13595 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-136270 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-27171 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-27456 (Medium) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-53613 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-53615 (High) is present on a and gone on b (fixed)
- `vulns` reader: CVE-2026-85091 (High) is present on a and gone on b (fixed)
- `vulns` reader: GHSA-hrxw-jjj6-2g2j (High) is present on a and gone on b (fixed)
- `vulns` reader: GHSA-qm7q-q8h9-jg8q (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2024-22365 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2025-6020 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-109518 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-115819 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-121758 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123828 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123829 (Low) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123862 (Low) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123863 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123864 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123865 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123866 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123867 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123868 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123871 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123872 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123874 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123875 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-123877 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-124851 (Low) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-126051 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-126765 (Low) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-13595 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-136270 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-27171 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-27456 (Medium) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-53613 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-53615 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: CVE-2026-85091 (High) is present on a and gone on b (fixed)
- `vulns` catalogue: GHSA-hrxw-jjj6-2g2j (High) is present on a and gone on b (fixed)
- `vulns` catalogue: GHSA-qm7q-q8h9-jg8q (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2024-22365 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2025-6020 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-109518 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-115819 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-121758 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123828 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123829 (Low) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123862 (Low) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123863 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123864 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123865 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123866 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123867 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123868 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123871 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123872 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123874 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123875 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-123877 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-124851 (Low) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-126051 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-126765 (Low) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-13595 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-136270 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-27171 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-27456 (Medium) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-53613 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-53615 (High) is present on a and gone on b (fixed)
- `vulns` live: CVE-2026-85091 (High) is present on a and gone on b (fixed)
- `vulns` live: GHSA-hrxw-jjj6-2g2j (High) is present on a and gone on b (fixed)
- `vulns` live: GHSA-qm7q-q8h9-jg8q (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2024-22365 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2025-6020 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-109518 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-115819 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-121758 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123828 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123829 (Low) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123862 (Low) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123863 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123864 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123865 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123866 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123867 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123868 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123871 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123872 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123874 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123875 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-123877 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-124851 (Low) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-126051 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-126765 (Low) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-13595 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-136270 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-27171 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-27456 (Medium) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-53613 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-53615 (High) is present on a and gone on b (fixed)
- `vulns` time: CVE-2026-85091 (High) is present on a and gone on b (fixed)
- `vulns` time: GHSA-hrxw-jjj6-2g2j (High) is present on a and gone on b (fixed)
- `vulns` time: GHSA-qm7q-q8h9-jg8q (Medium) is present on a and gone on b (fixed)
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
- `vuln-ceiling` reader: vuln-ceiling holds on b: 100 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` catalogue: vuln-ceiling holds on b: 100 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` live: vuln-ceiling holds on b: 100 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` time: vuln-ceiling holds on b: 100 advisories scanned, 17 critical or high, none with a fix available
- `asset-graph` reader: the asset graph changed: 182 → 185 immutable requests (JS 151 → 154, CSS 31 → 31), 1.7 MB → 1.0 MB; 7 network and 0 headers difference(s) are this churn
- `asset-graph` catalogue: the asset graph changed: 19 → 19 immutable requests (JS 15 → 15, CSS 4 → 4), 528 KB → 313 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 539 KB → 324 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reader-auth: the asset graph changed: 1219 → 1253 immutable requests (JS 1046 → 1080, CSS 173 → 173), 12.8 MB → 10.1 MB; 22 network and 0 headers difference(s) are this churn
- `asset-graph` reference: the asset graph changed: 129 → 133 immutable requests (JS 107 → 111, CSS 22 → 22), 1.2 MB → 1.2 MB; 2 network and 0 headers difference(s) are this churn
- `asset-graph` live-auth: the asset graph changed: 187 → 190 immutable requests (JS 157 → 160, CSS 30 → 30), 2.1 MB → 1.3 MB; 1 network and 0 headers difference(s) are this churn
- `asset-graph` time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 5.1 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn
- `replay` replay:topic-02: GET /_app/immutable/chunks/{{hash}}.js requested 44× on a, 46× on b
- `replay` replay:topic-02: new request on b: GET {{course}}/tutors.json
- `replay` replay:topic-02: new request on b: GET /_app/immutable/assets/1.{{hash}}.css
- `replay` replay:topic-02: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js
- `replay` replay:talk-01: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b
- `replay` replay:talk-01: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b
- `replay` replay:talk-01: request no longer made on b: GET /talk/localhost:8080/unit-1/topic-01/talk-01/__data.json?x-sveltekit-invalidated=100
- `replay` replay:talk-01: request no longer made on b: GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100
- `replay` replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b
- `replay` replay:note-01: request no longer made on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100
- `replay` replay:note-02: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b
- `replay` replay:note-02: request no longer made on b: GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100
- `replay` replay:lab-02-step-03: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b
- `replay` replay:lab-02-step-03: request no longer made on b: GET /lab/localhost:8080/unit-1/topic-02/book-lab-01/Step-03/__data.json?x-sveltekit-invalidated=100
- `replay` replay:missing-topic: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 46× on b
- `replay` replay:missing-topic: request no longer made on b: GET /topic/localhost:8080/unit-1/no-such-topic/__data.json?x-sveltekit-invalidated=100
- `slo` reader-availability: 100.0% of 31 reader requests not 5xx on b (its /metrics across the journeys), objective 99.90% (harness floor; monorepo 99.50%): holds
- `slo` reader-availability: 100.0% of 600 reader requests not 5xx on b (the k6 load leg), objective 99.90% (harness floor; monorepo 99.50%): holds
- `slo` reader-latency: 100.0% of 31 reader requests under 1s on b (its /metrics across the journeys), objective 99.0% (harness floor; monorepo 95.0%): holds
- `slo` reader-latency: 100.0% of 600 reader requests under 1s on b (the k6 load leg), objective 99.0% (harness floor; monorepo 95.0%): holds
- `slo` catalogue-availability: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` catalogue-latency: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-availability: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-latency: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-availability: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-latency: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` reader-latency-tail: 100.0% of 31 reader requests under 2.5s on b (its /metrics across the journeys), objective 99.0%: holds
- `slo` reader-latency-tail: 100.0% of 600 reader requests under 2.5s on b (the k6 load leg), objective 99.0%: holds
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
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
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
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

<details><summary>Stale claims (8)</summary>

- `network` `* /api/{me,profile,presence,analytics,courses/visit}` — Rule 0072: the reader stores a signed-in student's data through its /api routes, under the session's login
- `network` `* /api/whiteboard*` — Rule 0068: a signed-in student's whiteboard edits are saved through the server, in a room only its owner can read or overwrite
- `persistence` `*/tutors-connect-{courses,profiles}` — Rule 0072: student rows are written by the reader's server under the session's login, not by the browser
- `network` `GET /api/time/*` — CHANGELOG Unreleased (Time): the dashboard loads time data from the reader
- `logs` `reader-auth/{courseId,role}` — CHANGELOG Unreleased (Time): the reader logs each time data read with the course and the viewer's role (logs) (PR #320)
- `network` `POST /api/live/activity` — Rule 0330: When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. — Rule 0330: the reader sends each learning event to its own server (POST /api/live/activity) instead of broadcasting it from the browser (#481)
- `persistence` `*/realtime_claim_live_publish` — Rule 0331: When the reader's server receives a learning event, the reader shall publish it only to the activity feeds a live dashboard has watched in the last 90 seconds. — Rule 0331: the reader's server claims the topics to publish to, and charges the day's Live budget, through realtime_claim_live_publish (#481)
- `persistence` `*/realtime_watch` — Rule 0334: While it shows a course or the platform feed, the live dashboard shall report itself as a watcher of that feed every 60 seconds. — Rule 0334: while it shows a course or the platform feed, Tutors Live reports itself as a watcher of that feed through realtime_watch every 60 seconds (#481)

</details>

<sub>harness 1.66.0 (b098dc070386, contract 1.66.0) · 2026-12-12T17:51:54.610Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×6971, persistence-stub-requests×290, oauth-callback-state×110, media-range-status×40, chromium-compute-pressure-policy×1, hashed-assets×21016, footer-tutors-version×842, transport-length×272, transport-connection×272, transport-keepalive×272</sub>


</details>
