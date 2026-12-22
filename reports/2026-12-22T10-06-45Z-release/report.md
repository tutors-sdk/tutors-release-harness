## ✅ Release harness — release — PASS

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.0.0` | `quay.io/tutors-sdk/tutors-reader:18.1.0` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.0.0` | `quay.io/tutors-sdk/tutors-catalogue:18.1.0` |
| live | `quay.io/tutors-sdk/tutors-live:18.0.0` | `quay.io/tutors-sdk/tutors-live:18.1.0` |
| time | `quay.io/tutors-sdk/tutors-time:18.0.0` | `quay.io/tutors-sdk/tutors-time:18.1.0` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` · rev `0d83a7c25e59` · version `18.0.0` | `sha256:dc1a87f887f56ab77ecfb447f9c76d815d71277603123b1dd44d9588e7aa5dd8` · rev `30d16253b003` · version `18.1.0-rc.2` |
| catalogue image | `sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:56d1a1f56e702537bf60a56c97da24e5ea9ef189f4a9193b31ef3dfed7bd6670` · rev `30d16253b003` · version `18.1.0-rc.2` |
| live image | `sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:f6413c95268256a849c7623187b12ad12c99129aa8ebfddf1d11f7b15234ac72` · rev `30d16253b003` · version `18.1.0-rc.2` |
| time image | `sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:3090d51571fdb05c2c37fae800514a6fbd57c3ed7f07f095e3efeacdd161e8c5` · rev `30d16253b003` · version `18.1.0-rc.2` |

- every difference is claimed
- A/A consulted: clean at 2026-12-22T09:20:58.364Z

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | 2 findings (2 on production too) |
| catalogue | 1 finding (1 on production too) | holds | 2 findings (2 on production too) |
| live | 1 finding (1 on production too) | holds | 2 findings (2 on production too) |
| time | 1 finding (1 on production too) | holds | 2 findings (2 on production too) |

### Informing (55; 55 unclaimed): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

| engine | scope | what it found | level | claimed by |
|---|---|---|---|---|
| `image-hardening` | `reader/unrecorded-base` | reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `catalogue/unrecorded-base` | catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `live/unrecorded-base` | live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `time/unrecorded-base` | time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-143945` | reader: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/GHSA-wp8c-jm64-5g84` | reader: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-143945` | catalogue: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/GHSA-wp8c-jm64-5g84` | catalogue: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-143945` | live: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/GHSA-wp8c-jm64-5g84` | live: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-143945` | time: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/GHSA-wp8c-jm64-5g84` | time: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too) | no date set | unclaimed |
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
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Claimed differences (78)

| artefact | scope | claimed by |
|---|---|---|
| `dom` | `reader:search` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `reader:search-results` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #) |
| `screenshot` | `reader:course` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader:topic` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader:lab-step` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader:lab-step-2` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `catalogue:home` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `live:home` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:course` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:topic` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reference:lab` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0588-lecturer-locked` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0588-student-hidden` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0588-student-locked-card` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0582-course` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0582-lab-step` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0582-lab-step-2` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0582-lab-step-back` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0583-profile-menu` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0583-online-list` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0584-notebook-cell-2` | Rule 0830: While a student has not chosen a code style, the reader shall use the code style Match light/dark. — Rule 0830: while a student has not chosen a code style, the reader shall use the code style Match light/dark, which Rule 0829 colours GitHub Light on a light page, so the notebook's code cell is light where 18.0.0 showed it dark; and the release cut moves the footer's version from 18.0.0 to 18.1.0 |
| `screenshot` | `reader-auth:rule-0585-course-dark` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages |
| `screenshot` | `reader-auth:rule-0585-preferences-after-reload` | Rule 0830: While a student has not chosen a code style, the reader shall use the code style Match light/dark. — Rule 0830: while a student has not chosen a code style, the reader shall use the code style Match light/dark, so the Preferences menu's Code Style reads Match light/dark; and the release cut moves the footer's version from 18.0.0 to 18.1.0 |
| `screenshot` | `reader-auth:rule-0587-calendar-assessments` | Rule 0863: The reader shall draw the course calendar's Show filter with one arrow. — Rule 0863: the reader shall draw the course calendar's Show filter with one arrow, so the Assessments filter's arrow differs; and the release cut moves the footer's version from 18.0.0 to 18.1.0 |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `POST /api/analytics` | PR #697 (fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)) made it, declared in the CHANGELOG line: network: POST /api/analytics requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b |
| `axe` | `reader-auth:course` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:course` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0588-lecturer-locked` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0588-lecturer-locked` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0588-lecturer-locked` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0588-lecturer-locked` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0588-student-locked-card` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0588-student-locked-card` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0588-student-locked-card` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0588-student-locked-card` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0582-course` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0582-course` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0583-profile-menu` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `axe` | `reader-auth:rule-0583-profile-menu` | PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b |
| `persistence` | `rule-0583-presence/record_page_view` | PR #697 (fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)) made it, declared in the CHANGELOG line: persistence: RPC record_page_view — # row(s) on a, # on b |
| `sbom` | `reader/login` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `reader/node` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `reader/passwd` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `reader/source-map-js` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `reader/tutors-reader` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped |
| `sbom` | `catalogue/login` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `catalogue/node` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `catalogue/passwd` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `catalogue/tutors-catalogue` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped |
| `sbom` | `live/login` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `live/node` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `live/passwd` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `live/tutors-live` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped |
| `sbom` | `time/login` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `time/node` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `time/passwd` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `time/tutors-time` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped |

### Claim hygiene

11 claim(s) cover 71 failing hunk(s): 6.45 hunk(s) per claim, at most 20 under one claim (flagged above 10).

| artefact | scope | hunks | flag |
|---|---|---|---|
| `network` | `GET /_app/immutable/chunks/\{\{hash\}\}.js` | 20 | covers more than 10 hunks |
| `screenshot` | `{catalogue:home,live:home,reader-auth:course,reader-auth:rule-0582-course,reader-auth:rule-0582-lab-step,reader-auth:rule-0582-lab-step-2,reader-auth:rule-0582-lab-step-back,reader-auth:rule-0583-online-list,reader-auth:rule-0583-profile-menu,reader-auth:rule-0585-course-dark,reader-auth:rule-0588-lecturer-locked,reader-auth:rule-0588-student-hidden,reader-auth:rule-0588-student-locked-card,reader-auth:topic,reader:course,reader:lab-step,reader:lab-step-2,reader:topic,reference:lab}` | 19 | covers more than 10 hunks |
| `sbom` | `*/{login,node,passwd,source-map-js}` | 13 | covers more than 10 hunks |

A claim states that a difference is intended. One that covers many hunks, or everything, has stopped saying which. Split it, or explain it in the reason.

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 360.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 109 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 109 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.2 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 109 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 324.1 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 109 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 1.26 ms | 2.11 ms |
| b | 600 | 0 | 0 | 1.33 ms | 2.15 ms |

<details><summary>Informational (152)</summary>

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
- `build-provenance` reader: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.1.0-rc.2
- `build-provenance` catalogue: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.1.0-rc.2
- `build-provenance` live: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.1.0-rc.2
- `build-provenance` time: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.1.0-rc.2
- `vuln-ceiling` reader: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` reader: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` catalogue: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` live: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` live: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` time: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` time: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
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
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `headers-policy` catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)

</details>

<sub>harness 1.68.2 (da3d943f34ad, contract 1.68.2) · 2026-12-22T10:06:45.990Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×7069, persistence-stub-requests×283, oauth-callback-state×110, media-range-status×40, hashed-assets×21689, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>
