## ✅ Release harness — release — PASS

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

- every difference is claimed
- A/A consulted: clean at 2026-12-13T16:27:04.835Z

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | holds |
| catalogue | 1 finding (1 on production too) | holds | holds |
| live | 1 finding (1 on production too) | holds | holds |
| time | 1 finding (1 on production too) | holds | holds |

### Informing (63; 63 unclaimed): reported, never gates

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
| `replay` | `replay:note-01 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 40× on a, 42× on b | no date set | unclaimed |
| `replay` | `replay:note-01 GET {{course}}/tutors.json` | replay:note-01: new request on b: GET {{course}}/tutors.json | no date set | unclaimed |
| `replay` | `replay:note-01 GET /_app/immutable/assets/1.{{hash}}.css` | replay:note-01: new request on b: GET /_app/immutable/assets/1.{{hash}}.css | no date set | unclaimed |
| `replay` | `replay:note-01 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:note-01: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js | no date set | unclaimed |
| `replay` | `replay:note-02 GET {{course}}/tutors.json` | replay:note-02: GET {{course}}/tutors.json requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/assets/1.{{hash}}.css` | replay:note-02: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:note-02: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100` | replay:note-02: request no longer made on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:note-02 GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100` | replay:note-02: request no longer made on b: GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET /_app/immutable/chunks/{{hash}}.js` | replay:lab-02-step-03: GET /_app/immutable/chunks/{{hash}}.js requested 40× on a, 42× on b | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET {{course}}/tutors.json` | replay:lab-02-step-03: new request on b: GET {{course}}/tutors.json | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET /_app/immutable/assets/1.{{hash}}.css` | replay:lab-02-step-03: new request on b: GET /_app/immutable/assets/1.{{hash}}.css | no date set | unclaimed |
| `replay` | `replay:lab-02-step-03 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:lab-02-step-03: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js | no date set | unclaimed |
| `replay` | `replay:missing-topic GET {{course}}/tutors.json` | replay:missing-topic: GET {{course}}/tutors.json requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /_app/immutable/assets/1.{{hash}}.css` | replay:missing-topic: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /_app/immutable/nodes/1.{{hash}}.js` | replay:missing-topic: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /lab/localhost:8080/unit-1/topic-02/book-lab-01/Step-03/__data.json?x-sveltekit-invalidated=100` | replay:missing-topic: request no longer made on b: GET /lab/localhost:8080/unit-1/topic-02/book-lab-01/Step-03/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:missing-topic GET /topic/localhost:8080/unit-1/no-such-topic/__data.json?x-sveltekit-invalidated=100` | replay:missing-topic: request no longer made on b: GET /topic/localhost:8080/unit-1/no-such-topic/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Claimed differences (250)

| artefact | scope | claimed by |
|---|---|---|
| `dom` | `reader:home` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader:home` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader:course` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader:topic` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader:lab-step` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader:lab-step-2` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader:search` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader:search-results` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `catalogue:home` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `catalogue:home` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `live:home` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `live:home` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:course` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:topic` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reference:course` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reference:topic` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reference:lab` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reference:note` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0588-lecturer-locked` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0588-student-hidden` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0588-student-locked-card` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `live-auth:rule-0589-courses` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `live-auth:rule-0589-courses` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `live-auth:rule-0589-students` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `live-auth:rule-0589-students` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `time-auth:rule-0590-medians` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `time-auth:rule-0590-calendar-byweek` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `time-auth:rule-0590-calendar-byday` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `time-auth:rule-0591-lab-bylab` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `time-auth:rule-0591-lab-bystep` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `time-auth:rule-0591-learning-records` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `time-auth:rule-0591-student` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0582-course` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0582-lab-step` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0582-lab-step-2` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0582-lab-step-back` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0583-profile-menu` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0584-talk-slide-2` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0584-notebook-cell-2` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0584-quiz-results` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0585-course-dark` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0586-turned-away` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0586-turned-away` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0586-turned-away-again` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0586-turned-away-again` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0587-llm` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `dom` | `reader-auth:rule-0592-stroke-saved` | CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) |
| `screenshot` | `reader:home` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `reader:course` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader:topic` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader:lab-step` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader:lab-step-2` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `catalogue:home` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `live:home` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `reader-auth:course` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:topic` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reference:lab` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0588-lecturer-locked` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0588-student-hidden` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0588-student-locked-card` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `live-auth:rule-0589-courses` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `live-auth:rule-0589-students` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `reader-auth:rule-0582-course` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0582-lab-step` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0582-lab-step-2` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0582-lab-step-back` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0583-profile-menu` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0583-online-list` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0584-notebook-cell-2` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `screenshot` | `reader-auth:rule-0585-course-dark` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `reader-auth:rule-0585-preferences-after-reload` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `reader-auth:rule-0586-turned-away` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `reader-auth:rule-0586-turned-away-again` | CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) |
| `screenshot` | `reader-auth:rule-0587-calendar-assessments` | CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages |
| `network` | `GET /__data.json?x-sveltekit-trailing-slash=1&x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /course/localhost:8080/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /course/reference-course/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /note/reference-course/topic-07-reference/note-1/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /lab/harness-fixture/unit-1/topic-01/book-lab-01/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-fixture/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-fixture/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/assets/23.{{hash}}.css` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /_app/immutable/nodes/23.{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/assets/24.{{hash}}.css` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /_app/immutable/nodes/24.{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages |
| `network` | `GET /auth/harness-rules/__data.json?x-sveltekit-invalidated=10` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /course/harness-rules/__data.json?x-sveltekit-invalidated=100` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `network` | `GET /actor` | CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) |
| `metrics` | `reader/http_request_duration_seconds_count` | CHANGELOG v18.0.0, #605: half the reader requests under the same traffic, as the __data.json reloads are gone (traced to #605 by its code) |
| `metrics` | `reader/http_requests_total` | CHANGELOG v18.0.0, #605: half the reader requests under the same traffic, as the __data.json reloads are gone (traced to #605 by its code) |
| `logs` | `reader/info` | CHANGELOG v18.0.0, #605: half the info-level request lines under the same traffic, as the __data.json reloads are gone (traced to #605 by its code) |
| `focus` | `reader:home` | CHANGELOG v18.0.0, #593: the Validator link adds a stop to the header keyboard order (traced to #593 by its code) |
| `focus` | `catalogue:home` | CHANGELOG v18.0.0, #593: the Validator link adds a stop to the header keyboard order (traced to #593 by its code) |
| `focus` | `live:home` | CHANGELOG v18.0.0, #593: the Validator link adds a stop to the header keyboard order (traced to #593 by its code) |
| `focus` | `live-auth:rule-0589-courses` | CHANGELOG v18.0.0, #593: the Validator link adds a stop to the header keyboard order (traced to #593 by its code) |
| `focus` | `live-auth:rule-0589-students` | CHANGELOG v18.0.0, #593: the Validator link adds a stop to the header keyboard order (traced to #593 by its code) |
| `focus` | `reader-auth:rule-0586-turned-away` | CHANGELOG v18.0.0, #593: the Validator link adds a stop to the header keyboard order (traced to #593 by its code) |
| `focus` | `reader-auth:rule-0586-turned-away-again` | CHANGELOG v18.0.0, #593: the Validator link adds a stop to the header keyboard order (traced to #593 by its code) |
| `image-manifest` | `reader/base` | CHANGELOG v18.0.0, #616: Node moves to 26.13.1 and every image is rebuilt on that base (image-manifest declared by #616) |
| `sbom` | `reader/apt` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/bsdutils` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/dompurify` | CHANGELOG v18.0.0, #643: dompurify 3.5.1 for CVE-2026-144292 (sbom declared by #643) |
| `sbom` | `reader/libapt-pkg6.0` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libblkid1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libc-bin` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libc6` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libmount1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libpam-modules` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libpam-modules-bin` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libpam-runtime` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libpam0g` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libsmartcols1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libuuid1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/libzstd1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/mount` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/node` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/tutors-reader` | CHANGELOG v18.0.0 release cut (3c6c9df): the four apps move from 17.1.0 to 18.0.0 |
| `sbom` | `reader/util-linux` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/util-linux-extra` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `reader/zlib1g` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `image-manifest` | `catalogue/base` | CHANGELOG v18.0.0, #616: Node moves to 26.13.1 and every image is rebuilt on that base (image-manifest declared by #616) |
| `sbom` | `catalogue/apt` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/bsdutils` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/dompurify` | CHANGELOG v18.0.0, #643: dompurify 3.5.1 for CVE-2026-144292 (sbom declared by #643) |
| `sbom` | `catalogue/libapt-pkg6.0` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libblkid1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libc-bin` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libc6` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libmount1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libpam-modules` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libpam-modules-bin` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libpam-runtime` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libpam0g` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libsmartcols1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libuuid1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/libzstd1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/mount` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/node` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/tutors-catalogue` | CHANGELOG v18.0.0 release cut (3c6c9df): the four apps move from 17.1.0 to 18.0.0 |
| `sbom` | `catalogue/util-linux` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/util-linux-extra` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `catalogue/zlib1g` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `image-manifest` | `live/base` | CHANGELOG v18.0.0, #616: Node moves to 26.13.1 and every image is rebuilt on that base (image-manifest declared by #616) |
| `sbom` | `live/apt` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/bsdutils` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/dompurify` | CHANGELOG v18.0.0, #643: dompurify 3.5.1 for CVE-2026-144292 (sbom declared by #643) |
| `sbom` | `live/libapt-pkg6.0` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libblkid1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libc-bin` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libc6` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libmount1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libpam-modules` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libpam-modules-bin` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libpam-runtime` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libpam0g` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libsmartcols1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libuuid1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/libzstd1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/mount` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/node` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/tutors-live` | CHANGELOG v18.0.0 release cut (3c6c9df): the four apps move from 17.1.0 to 18.0.0 |
| `sbom` | `live/util-linux` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/util-linux-extra` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `live/zlib1g` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `image-manifest` | `time/base` | CHANGELOG v18.0.0, #616: Node moves to 26.13.1 and every image is rebuilt on that base (image-manifest declared by #616) |
| `sbom` | `time/apt` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/bsdutils` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/dompurify` | CHANGELOG v18.0.0, #643: dompurify 3.5.1 for CVE-2026-144292 (sbom declared by #643) |
| `sbom` | `time/libapt-pkg6.0` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libblkid1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libc-bin` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libc6` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libmount1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libpam-modules` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libpam-modules-bin` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libpam-runtime` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libpam0g` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libsmartcols1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libuuid1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/libzstd1` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/mount` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/node` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/tutors-time` | CHANGELOG v18.0.0 release cut (3c6c9df): the four apps move from 17.1.0 to 18.0.0 |
| `sbom` | `time/util-linux` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/util-linux-extra` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |
| `sbom` | `time/zlib1g` | CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) |

### Claim hygiene

25 claim(s) cover 250 failing hunk(s): 10 hunk(s) per claim, at most 76 under one claim (flagged above 10).

| artefact | scope | hunks | flag |
|---|---|---|---|
| `sbom` | `{catalogue/apt,catalogue/bsdutils,catalogue/libapt-pkg6.0,catalogue/libblkid1,catalogue/libc-bin,catalogue/libc6,catalogue/libmount1,catalogue/libpam-modules,catalogue/libpam-modules-bin,catalogue/libpam-runtime,catalogue/libpam0g,catalogue/libsmartcols1,catalogue/libuuid1,catalogue/libzstd1,catalogue/mount,catalogue/node,catalogue/util-linux,catalogue/util-linux-extra,catalogue/zlib1g,live/apt,live/bsdutils,live/libapt-pkg6.0,live/libblkid1,live/libc-bin,live/libc6,live/libmount1,live/libpam-modules,live/libpam-modules-bin,live/libpam-runtime,live/libpam0g,live/libsmartcols1,live/libuuid1,live/libzstd1,live/mount,live/node,live/util-linux,live/util-linux-extra,live/zlib1g,reader/apt,reader/bsdutils,reader/libapt-pkg6.0,reader/libblkid1,reader/libc-bin,reader/libc6,reader/libmount1,reader/libpam-modules,reader/libpam-modules-bin,reader/libpam-runtime,reader/libpam0g,reader/libsmartcols1,reader/libuuid1,reader/libzstd1,reader/mount,reader/node,reader/util-linux,reader/util-linux-extra,reader/zlib1g,time/apt,time/bsdutils,time/libapt-pkg6.0,time/libblkid1,time/libc-bin,time/libc6,time/libmount1,time/libpam-modules,time/libpam-modules-bin,time/libpam-runtime,time/libpam0g,time/libsmartcols1,time/libuuid1,time/libzstd1,time/mount,time/node,time/util-linux,time/util-linux-extra,time/zlib1g}` | 76 | covers more than 10 hunks |
| `dom` | `{catalogue:home,live-auth:rule-0589-courses,live-auth:rule-0589-students,live:home,reader-auth:course,reader-auth:rule-0582-course,reader-auth:rule-0582-lab-step,reader-auth:rule-0582-lab-step-2,reader-auth:rule-0582-lab-step-back,reader-auth:rule-0583-profile-menu,reader-auth:rule-0584-notebook-cell-2,reader-auth:rule-0584-quiz-results,reader-auth:rule-0584-talk-slide-2,reader-auth:rule-0585-course-dark,reader-auth:rule-0585-preferences-after-reload,reader-auth:rule-0586-turned-away,reader-auth:rule-0586-turned-away-again,reader-auth:rule-0587-llm,reader-auth:rule-0588-lecturer-locked,reader-auth:rule-0588-student-hidden,reader-auth:rule-0588-student-locked-card,reader-auth:rule-0592-stroke-saved,reader-auth:topic,reader:course,reader:home,reader:lab-step,reader:lab-step-2,reader:search,reader:search-results,reader:topic,reference:course,reference:lab,reference:note,reference:topic,time-auth:rule-0590-calendar-byday,time-auth:rule-0590-calendar-byweek,time-auth:rule-0590-medians,time-auth:rule-0591-lab-bylab,time-auth:rule-0591-lab-bystep,time-auth:rule-0591-learning-records,time-auth:rule-0591-student}` | 49 | covers more than 10 hunks |
| `network` | `GET /_app/immutable/chunks/\{\{hash\}\}.js` | 20 | covers more than 10 hunks |
| `screenshot` | `{reader-auth:course,reader-auth:rule-0582-course,reader-auth:rule-0582-lab-step,reader-auth:rule-0582-lab-step-2,reader-auth:rule-0582-lab-step-back,reader-auth:rule-0583-online-list,reader-auth:rule-0583-profile-menu,reader-auth:rule-0584-notebook-cell-2,reader-auth:rule-0587-calendar-assessments,reader-auth:rule-0588-lecturer-locked,reader-auth:rule-0588-student-hidden,reader-auth:rule-0588-student-locked-card,reader-auth:topic,reader:course,reader:lab-step,reader:lab-step-2,reader:topic,reference:lab}` | 18 | covers more than 10 hunks |
| `network` | `GET /actor` | 14 | covers more than 10 hunks |

A claim states that a difference is intended. One that covers many hunks, or everything, has stopped saying which. Split it, or explain it in the reason.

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
| a | 601 | 0 | 0 | 0.93 ms | 1.59 ms |
| b | 601 | 0 | 0 | 0.95 ms | 1.68 ms |

<details><summary>Informational (210)</summary>

- `timing` journey rule-0582-signed-in-lab median 6677ms → 8234ms but not significant (p=0.144, +23%, n=5/5; smallest slowdown 5/5 runs could detect: about 32%)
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
- `replay` replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 40× on a, 42× on b
- `replay` replay:note-01: new request on b: GET {{course}}/tutors.json
- `replay` replay:note-01: new request on b: GET /_app/immutable/assets/1.{{hash}}.css
- `replay` replay:note-01: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js
- `replay` replay:note-02: GET {{course}}/tutors.json requested 2× on a, 1× on b
- `replay` replay:note-02: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b
- `replay` replay:note-02: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b
- `replay` replay:note-02: request no longer made on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100
- `replay` replay:note-02: request no longer made on b: GET /note/localhost:8080/unit-1/topic-02/note-02/__data.json?x-sveltekit-invalidated=100
- `replay` replay:lab-02-step-03: GET /_app/immutable/chunks/{{hash}}.js requested 40× on a, 42× on b
- `replay` replay:lab-02-step-03: new request on b: GET {{course}}/tutors.json
- `replay` replay:lab-02-step-03: new request on b: GET /_app/immutable/assets/1.{{hash}}.css
- `replay` replay:lab-02-step-03: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js
- `replay` replay:missing-topic: GET {{course}}/tutors.json requested 2× on a, 1× on b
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
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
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

<sub>harness 1.67.1 (c8fc684fb455, contract 1.67.1) · 2026-12-13T22:19:18.724Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×6948, persistence-stub-requests×290, oauth-callback-state×110, media-range-status×42, hashed-assets×21016, footer-tutors-version×840, transport-length×272, transport-connection×272, transport-keepalive×272</sub>
