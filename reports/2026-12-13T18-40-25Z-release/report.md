## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:17.1.0` | `quay.io/tutors-sdk/tutors-reader:18.0.0` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:17.1.0` | `quay.io/tutors-sdk/tutors-catalogue:18.0.0` |
| live | `quay.io/tutors-sdk/tutors-live:17.1.0` | `quay.io/tutors-sdk/tutors-live:18.0.0` |
| time | `quay.io/tutors-sdk/tutors-time:17.1.0` | `quay.io/tutors-sdk/tutors-time:18.0.0` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:84aa66d82a6482006b0c92ed6db363ca244c5afea3d5673806560371e062f5c3` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` · rev `0d83a7c25e59` · version `18.0.0` |
| catalogue image | `sha256:ecd47ce9b7cc160b8a913a31309e3b2aa637933988569d6aaedab3ae5fe78361` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` · rev `0d83a7c25e59` · version `18.0.0-rc.1` |
| live image | `sha256:ca80e0e78a9b225b297ce4ccee1825204cd8fd501f3784829680ac4c0e49a6f9` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` · rev `0d83a7c25e59` · version `18.0.0-rc.1` |
| time image | `sha256:786e81c15a7a9537d71845df7e46efe49e3706df3c27656ee7d8072ada164b90` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` · rev `0d83a7c25e59` · version `18.0.0-rc.1` |

- 250 unclaimed diff(s)
- A/A consulted: clean at 2026-12-13T16:27:04.835Z

### 250 unclaimed differences, 21 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `sbom` package bumped (24 packages: `apt`, `bsdutils`, `dompurify`, `libapt-pkg6.0`, `libblkid1`, `libc-bin`, `libc6`, `libmount1` and 16 more) | 84 | reader, catalogue, live, time | — | reader: package bumped: apt 2.6.1 → 2.6.2 |
| `dom` semantic DOM differs (+# −# lines at line #) | 49 | reader, catalogue, live, time | 41: `catalogue:home`, `live-auth:rule-0589-courses`, `live-auth:rule-0589-students`, `live:home`, `reader-auth:course`, `reader-auth:rule-0582-course` and 35 more | reader:home: semantic DOM differs (+2 −0 lines at line 23) |
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 27 | reader, catalogue, live | 27: `catalogue:home`, `live-auth:rule-0589-courses`, `live-auth:rule-0589-students`, `live:home`, `reader-auth:course`, `reader-auth:rule-0582-course` and 21 more | reader:home: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `network` GET {{asset}} requested #× on a, #× on b (1 route: `GET /_app/immutable/chunks/{{hash}}.js`) | 19 | reader, live | 19: `live-auth:rule-0589-courses`, `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark` and 13 more | reader:home: GET /_app/immutable/chunks/{{hash}}.js requested 36× on a, 37× on b |
| `network` new request on b: GET /actor | 14 | reader, live | 14: `live-auth:rule-0589-courses`, `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark` and 8 more | reader-auth:sign-in: new request on b: GET /actor |
| `network` request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=# | 9 | reader | 9: `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader-auth:rule-0587-calendar-assessments`, `reader-auth:rule-0588-lecturer-locked` and 3 more | reader-auth:rule-0588-lecturer-locked: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `focus` keyboard order changed (# stops on a, # on b) | 7 | reader, catalogue, live | 7: `catalogue:home`, `live-auth:rule-0589-courses`, `live-auth:rule-0589-students`, `live:home`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again` and 1 more | reader:home: keyboard order changed (12 stops on a, 12 on b) |
| `network` new request on b: GET {{asset}} (3 routes: `GET /_app/immutable/assets/24.{{hash}}.css`, `GET /_app/immutable/chunks/{{hash}}.js`, `GET /_app/immutable/nodes/24.{{hash}}.js`) | 7 | reader | 4: `reader-auth:rule-0584-quiz-results`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader:home` | reader:home: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=# | 7 | reader | 7: `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0587-calendar-assessments`, `reader-auth:rule-0588-lecturer-locked`, `reader-auth:rule-0588-student-hidden` and 1 more | reader-auth:rule-0588-lecturer-locked: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` request no longer made on b: GET {{asset}} (2 routes: `GET /_app/immutable/assets/23.{{hash}}.css`, `GET /_app/immutable/nodes/23.{{hash}}.js`) | 6 | reader | 3: `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader:home` | reader:home: request no longer made on b: GET /_app/immutable/assets/23.{{hash}}.css |
| `image-manifest` built FROM a different base image (lowest layer #a#b# → #e#) | 4 | reader, catalogue, live, time | — | reader: built FROM a different base image (lowest layer 44a87794b739 → 606229031e76) |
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

- `dom`, `screenshot` on 10 pages (21 differences): `reader-auth:rule-0582-lab-step`, `reader-auth:rule-0582-lab-step-2`, `reader-auth:rule-0582-lab-step-back`, `reader-auth:rule-0584-notebook-cell-2`, `reader-auth:rule-0585-preferences-after-reload`, `reader-auth:topic` and 4 more
- `dom`, `network`, `screenshot` on 8 pages (44 differences): `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0583-profile-menu`, `reader-auth:rule-0585-course-dark`, `reader-auth:rule-0588-lecturer-locked`, `reader-auth:rule-0588-student-hidden` and 2 more
- `dom`, `network` on 6 pages (21 differences): `reader-auth:rule-0584-quiz-results`, `reader-auth:rule-0584-talk-slide-2`, `reader-auth:rule-0592-stroke-saved`, `reader:search`, `reference:course`, `reference:note`
- `dom`, `focus`, `network`, `screenshot` on 4 pages (42 differences): `live-auth:rule-0589-courses`, `reader-auth:rule-0586-turned-away`, `reader-auth:rule-0586-turned-away-again`, `reader:home`
- `dom`, `focus`, `screenshot` on 3 pages (12 differences): `catalogue:home`, `live-auth:rule-0589-students`, `live:home`
- `network`, `screenshot` on 1 page (5 differences): `reader-auth:rule-0587-calendar-assessments`

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0586-private-course`: Rule 0586 (exercises 0011, 0267): 23 differences in dom, focus, network, screenshot
- `rule-0588-content-lock`: Rule 0588 (exercises 0052, 0053, 0054): 17 differences in dom, network, screenshot
- `rule-0589-live`: Rule 0589 (exercises 0330, 0335): 13 differences in dom, focus, network, screenshot
- `rule-0582-signed-in-lab`: Rule 0582 (exercises 0011, 0250, 0252, 0260, 0303, 0330): 12 differences in dom, network, screenshot
- `rule-0584-quiz-notebook-talk`: Rule 0584 (exercises 0047, 0049, 0050): 9 differences in dom, network, screenshot
- `rule-0585-preferences`: Rule 0585 (exercises 0037, 0038, 0039): 9 differences in dom, network, screenshot
- `rule-0583-presence`: Rule 0583 (exercises 0046, 0064, 0280): 7 differences in dom, network, screenshot
- `rule-0587-calendar-llm`: Rule 0587 (exercises 0042, 0284): 6 differences in dom, network, screenshot
- `rule-0592-whiteboard`: Rule 0592 (exercises 0275, 0276): 5 differences in dom, network
- `rule-0591-time-labs`: Rule 0591 (exercises 0319): 4 differences in dom
- `rule-0590-time-calendar`: Rule 0590 (exercises 0319): 3 differences in dom

### Unclaimed differences (250)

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
| `screenshot` | `reader:course` | reader:course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader:topic` | reader:topic: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader:lab-step` | reader:lab-step: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader:lab-step-2` | reader:lab-step-2: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `catalogue:home` | catalogue:home: 0.38% of pixels differ in 806×403 at (31, 357) (threshold 0.10%) |
| `screenshot` | `live:home` | live:home: 0.38% of pixels differ in 806×403 at (31, 357) (threshold 0.10%) |
| `screenshot` | `reader-auth:course` | reader-auth:course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:topic` | reader-auth:topic: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reference:lab` | reference:lab: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-lecturer-locked` | reader-auth:rule-0588-lecturer-locked: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-student-hidden` | reader-auth:rule-0588-student-hidden: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-student-locked-card` | reader-auth:rule-0588-student-locked-card: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `live-auth:rule-0589-courses` | live-auth:rule-0589-courses: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `live-auth:rule-0589-students` | live-auth:rule-0589-students: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-course` | reader-auth:rule-0582-course: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step` | reader-auth:rule-0582-lab-step: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step-2` | reader-auth:rule-0582-lab-step-2: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step-back` | reader-auth:rule-0582-lab-step-back: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0583-profile-menu` | reader-auth:rule-0583-profile-menu: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0583-online-list` | reader-auth:rule-0583-online-list: 0.23% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: 0.25% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0585-course-dark` | reader-auth:rule-0585-course-dark: 0.18% of pixels differ in 546×13 at (399, 749) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: 0.18% of pixels differ in 546×13 at (399, 749) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0586-turned-away` | reader-auth:rule-0586-turned-away: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0586-turned-away-again` | reader-auth:rule-0586-turned-away-again: 0.12% of pixels differ in 116×125 at (31, 357) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0587-calendar-assessments` | reader-auth:rule-0587-calendar-assessments: 0.23% of pixels differ in 458×13 at (379, 747) (threshold 0.10%) |
| `network` | `GET /__data.json?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=100` | reader:home: request no longer made on b: GET /__data.json?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | reader:home: request no longer made on b: GET /_app/immutable/assets/23.{{hash}}.css |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader:home: GET /_app/immutable/chunks/{{hash}}.js requested 36× on a, 37× on b |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | reader:home: request no longer made on b: GET /_app/immutable/nodes/23.{{hash}}.js |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | reader:home: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | reader:home: new request on b: GET /_app/immutable/nodes/24.{{hash}}.js |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader:course: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 46× on b |
| `network` | `GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100` | reader:course: request no longer made on b: GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader:search: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 46× on b |
| `network` | `GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100` | reader:search: request no longer made on b: GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:sign-in: GET /_app/immutable/chunks/{{hash}}.js requested 29× on a, 30× on b |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | reader-auth:sign-in: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /actor` | reader-auth:sign-in: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:course: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 46× on b |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | reader-auth:course: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:course: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reference:course: GET /_app/immutable/chunks/{{hash}}.js requested 47× on a, 49× on b |
| `network` | `GET /course/reference-course/__data.json?x-sveltekit-invalidated=100` | reference:course: request no longer made on b: GET /course/reference-course/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reference:note: GET /_app/immutable/chunks/{{hash}}.js requested 43× on a, 45× on b |
| `network` | `GET /note/reference-course/topic-07-reference/note-1/__data.json?x-sveltekit-invalidated=100` | reference:note: request no longer made on b: GET /note/reference-course/topic-07-reference/note-1/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-lecturer-locked: GET /_app/immutable/chunks/{{hash}}.js requested 74× on a, 77× on b |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0588-lecturer-locked: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0588-lecturer-locked: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0588-lecturer-locked: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-student-hidden: GET /_app/immutable/chunks/{{hash}}.js requested 74× on a, 77× on b |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0588-student-hidden: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0588-student-hidden: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0588-student-hidden: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0588-student-locked-card: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 47× on b |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0588-student-locked-card: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0588-student-locked-card: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | live-auth:rule-0589-courses: GET /_app/immutable/chunks/{{hash}}.js requested 129× on a, 132× on b |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | live-auth:rule-0589-courses: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | live-auth:rule-0589-courses: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /lab/harness-fixture/unit-1/topic-01/book-lab-01/__data.json?x-sveltekit-invalidated=100` | live-auth:rule-0589-courses: request no longer made on b: GET /lab/harness-fixture/unit-1/topic-01/book-lab-01/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | live-auth:rule-0589-courses: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0582-course: GET /_app/immutable/chunks/{{hash}}.js requested 74× on a, 76× on b |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0582-course: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0582-course: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0582-course: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0583-profile-menu: GET /_app/immutable/chunks/{{hash}}.js requested 74× on a, 76× on b |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0583-profile-menu: request no longer made on b: GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0583-profile-menu: request no longer made on b: GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0583-profile-menu: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0584-talk-slide-2: GET /_app/immutable/chunks/{{hash}}.js requested 78× on a, 81× on b |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0584-talk-slide-2: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0584-talk-slide-2: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0584-talk-slide-2: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0584-quiz-results: new request on b: GET /_app/immutable/chunks/{{hash}}.js |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0585-course-dark: GET /_app/immutable/chunks/{{hash}}.js requested 119× on a, 124× on b |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0585-course-dark: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0585-course-dark: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0585-course-dark: new request on b: GET /actor |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | reader-auth:rule-0586-turned-away: request no longer made on b: GET /_app/immutable/assets/23.{{hash}}.css |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0586-turned-away: GET /_app/immutable/chunks/{{hash}}.js requested 74× on a, 77× on b |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | reader-auth:rule-0586-turned-away: request no longer made on b: GET /_app/immutable/nodes/23.{{hash}}.js |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0586-turned-away: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0586-turned-away: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | reader-auth:rule-0586-turned-away: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | reader-auth:rule-0586-turned-away: new request on b: GET /_app/immutable/nodes/24.{{hash}}.js |
| `network` | `GET /actor` | reader-auth:rule-0586-turned-away: new request on b: GET /actor |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | reader-auth:rule-0586-turned-away-again: request no longer made on b: GET /_app/immutable/assets/23.{{hash}}.css |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0586-turned-away-again: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 47× on b |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | reader-auth:rule-0586-turned-away-again: request no longer made on b: GET /_app/immutable/nodes/23.{{hash}}.js |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0586-turned-away-again: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | reader-auth:rule-0586-turned-away-again: new request on b: GET /_app/immutable/assets/24.{{hash}}.css |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | reader-auth:rule-0586-turned-away-again: new request on b: GET /_app/immutable/nodes/24.{{hash}}.js |
| `network` | `GET /actor` | reader-auth:rule-0586-turned-away-again: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0587-calendar-assessments: GET /_app/immutable/chunks/{{hash}}.js requested 74× on a, 77× on b |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | reader-auth:rule-0587-calendar-assessments: request no longer made on b: GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10 |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | reader-auth:rule-0587-calendar-assessments: request no longer made on b: GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100 |
| `network` | `GET /actor` | reader-auth:rule-0587-calendar-assessments: new request on b: GET /actor |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | reader-auth:rule-0592-stroke-saved: GET /_app/immutable/chunks/{{hash}}.js requested 75× on a, 78× on b |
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
| `image-manifest` | `reader/base` | reader: built FROM a different base image (lowest layer 44a87794b739 → 606229031e76) |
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
| `sbom` | `reader/node` | reader: package bumped: node 26.13.0 → 26.13.1 |
| `sbom` | `reader/tutors-reader` | reader: package bumped: tutors-reader 17.1.0 → 18.0.0 |
| `sbom` | `reader/util-linux` | reader: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/util-linux-extra` | reader: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `reader/zlib1g` | reader: package bumped: zlib1g 1:1.2.13.dfsg-1 → 1:1.2.13.dfsg-1+deb12u1 |
| `image-manifest` | `catalogue/base` | catalogue: built FROM a different base image (lowest layer 44a87794b739 → 606229031e76) |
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
| `sbom` | `catalogue/node` | catalogue: package bumped: node 26.13.0 → 26.13.1 |
| `sbom` | `catalogue/tutors-catalogue` | catalogue: package bumped: tutors-catalogue 17.1.0 → 18.0.0 |
| `sbom` | `catalogue/util-linux` | catalogue: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/util-linux-extra` | catalogue: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `catalogue/zlib1g` | catalogue: package bumped: zlib1g 1:1.2.13.dfsg-1 → 1:1.2.13.dfsg-1+deb12u1 |
| `image-manifest` | `live/base` | live: built FROM a different base image (lowest layer 44a87794b739 → 606229031e76) |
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
| `sbom` | `live/node` | live: package bumped: node 26.13.0 → 26.13.1 |
| `sbom` | `live/tutors-live` | live: package bumped: tutors-live 17.1.0 → 18.0.0 |
| `sbom` | `live/util-linux` | live: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/util-linux-extra` | live: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `live/zlib1g` | live: package bumped: zlib1g 1:1.2.13.dfsg-1 → 1:1.2.13.dfsg-1+deb12u1 |
| `image-manifest` | `time/base` | time: built FROM a different base image (lowest layer 44a87794b739 → 606229031e76) |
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
| `sbom` | `time/node` | time: package bumped: node 26.13.0 → 26.13.1 |
| `sbom` | `time/tutors-time` | time: package bumped: tutors-time 17.1.0 → 18.0.0 |
| `sbom` | `time/util-linux` | time: package bumped: util-linux 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/util-linux-extra` | time: package bumped: util-linux-extra 2.38.1-5+deb12u3 → 2.38.1-5+deb12u4 |
| `sbom` | `time/zlib1g` | time: package bumped: zlib1g 1:1.2.13.dfsg-1 → 1:1.2.13.dfsg-1+deb12u1 |

<details><summary>Detail of 87 difference(s)</summary>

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

… and 67 more in report.json.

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
| `replay` | `replay:topic-02 GET /_app/immutable/chunks/{{hash}}.js` | replay:topic-02: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 46× on b | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100` | replay:topic-02: request no longer made on b: GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /_app/immutable/chunks/{{hash}}.js` | replay:talk-01: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 43× on b | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /talk/localhost:8080/unit-1/topic-01/talk-01/__data.json?x-sveltekit-invalidated=100` | replay:talk-01: request no longer made on b: GET /talk/localhost:8080/unit-1/topic-01/talk-01/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:note-01 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b | no date set | unclaimed |
| `replay` | `replay:note-01 GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100` | replay:note-01: request no longer made on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-02: GET /_app/immutable/chunks/{{hash}}.js requested 40× on a, 42× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET {{course}}/tutors.json` | replay:note-02: new request on b: GET {{course}}/tutors.json | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/assets/1.{{hash}}.css` | replay:note-02: new request on b: GET /_app/immutable/assets/1.{{hash}}.css | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:note-02: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET /_app/immutable/chunks/{{hash}}.js` | replay:lab-02-step-03: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100` | replay:lab-02-step-03: request no longer made on b: GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /_app/immutable/assets/1.{{hash}}.css` | replay:missing-topic: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /_app/immutable/nodes/1.{{hash}}.js` | replay:missing-topic: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /lab/localhost:8080/unit-1/topic-02/book-lab-01/Step-03/__data.json?x-sveltekit-invalidated=100` | replay:missing-topic: request no longer made on b: GET /lab/localhost:8080/unit-1/topic-02/book-lab-01/Step-03/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /topic/localhost:8080/unit-1/no-such-topic/__data.json?x-sveltekit-invalidated=100` | replay:missing-topic: request no longer made on b: GET /topic/localhost:8080/unit-1/no-such-topic/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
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

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 329.5 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 288.7 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 289.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 293.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 101 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 1.21 ms | 2.26 ms |
| b | 601 | 0 | 0 | 1.26 ms | 2.27 ms |

<details><summary>Informational (204)</summary>

- `timing` journey rule-0582-signed-in-lab median 6203ms → 7809ms but not significant (p=0.144, +26%, n=5/5; smallest slowdown 5/5 runs could detect: about 61%)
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
- `build-provenance` reader: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.0.0
- `build-provenance` catalogue: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.0.0-rc.1
- `build-provenance` live: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.0.0-rc.1
- `build-provenance` time: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.0.0-rc.1
- `vuln-ceiling` reader: vuln-ceiling holds on b: 101 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` catalogue: vuln-ceiling holds on b: 101 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` live: vuln-ceiling holds on b: 101 advisories scanned, 17 critical or high, none with a fix available
- `vuln-ceiling` time: vuln-ceiling holds on b: 101 advisories scanned, 17 critical or high, none with a fix available
- `asset-graph` reader: the asset graph changed: 182 → 185 immutable requests (JS 151 → 154, CSS 31 → 31), 1.7 MB → 1.0 MB; 7 network and 0 headers difference(s) are this churn
- `asset-graph` catalogue: the asset graph changed: 19 → 19 immutable requests (JS 15 → 15, CSS 4 → 4), 528 KB → 313 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 539 KB → 324 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reader-auth: the asset graph changed: 1219 → 1253 immutable requests (JS 1046 → 1080, CSS 173 → 173), 12.8 MB → 10.1 MB; 22 network and 0 headers difference(s) are this churn
- `asset-graph` reference: the asset graph changed: 129 → 133 immutable requests (JS 107 → 111, CSS 22 → 22), 1.2 MB → 1.2 MB; 2 network and 0 headers difference(s) are this churn
- `asset-graph` live-auth: the asset graph changed: 187 → 190 immutable requests (JS 157 → 160, CSS 30 → 30), 2.1 MB → 1.3 MB; 1 network and 0 headers difference(s) are this churn
- `asset-graph` time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 5.1 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn
- `replay` replay:topic-02: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 46× on b
- `replay` replay:topic-02: request no longer made on b: GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100
- `replay` replay:talk-01: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 43× on b
- `replay` replay:talk-01: request no longer made on b: GET /talk/localhost:8080/unit-1/topic-01/talk-01/__data.json?x-sveltekit-invalidated=100
- `replay` replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b
- `replay` replay:note-01: request no longer made on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100
- `replay` replay:note-02: GET /_app/immutable/chunks/{{hash}}.js requested 40× on a, 42× on b
- `replay` replay:note-02: new request on b: GET {{course}}/tutors.json
- `replay` replay:note-02: new request on b: GET /_app/immutable/assets/1.{{hash}}.css
- `replay` replay:note-02: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js
- `replay` replay:lab-02-step-03: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 42× on b
- `replay` replay:lab-02-step-03: request no longer made on b: GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100
- `replay` replay:missing-topic: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b
- `replay` replay:missing-topic: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b
- `replay` replay:missing-topic: request no longer made on b: GET /lab/localhost:8080/unit-1/topic-02/book-lab-01/Step-03/__data.json?x-sveltekit-invalidated=100
- `replay` replay:missing-topic: request no longer made on b: GET /topic/localhost:8080/unit-1/no-such-topic/__data.json?x-sveltekit-invalidated=100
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
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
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

<sub>harness 1.67.0 (8e114ec6f480, contract 1.67.0) · 2026-12-13T18:40:25.025Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×6954, persistence-stub-requests×290, oauth-callback-state×110, media-range-status×42, chromium-compute-pressure-policy×1, hashed-assets×21016, footer-tutors-version×840, transport-length×272, transport-connection×272, transport-keepalive×272</sub>
