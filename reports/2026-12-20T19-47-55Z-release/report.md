## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.0.0@sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` | `quay.io/tutors-sdk/tutors-reader:18.1.0-rc.1@sha256:19b4089a2942bb2194e8e8e4d636aca18adc8013409b277010f54b5d2360c9e0` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.0.0@sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` | `quay.io/tutors-sdk/tutors-catalogue:18.1.0-rc.1@sha256:b65ba98433d5501a57d3777f1c942fdc16ccfd46b254f87a938618e80ab5de61` |
| live | `quay.io/tutors-sdk/tutors-live:18.0.0@sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` | `quay.io/tutors-sdk/tutors-live:18.1.0-rc.1@sha256:d15f97753182012aeaee3883e0e480a5a3253a8f30f0079503f5f4785c20408d` |
| time | `quay.io/tutors-sdk/tutors-time:18.0.0@sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` | `quay.io/tutors-sdk/tutors-time:18.1.0-rc.1@sha256:9d7fb6048dcd2867237f7b23fb8f957609389f5845a9378879258c5e56abfbad` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` · rev `0d83a7c25e59` · version `18.0.0` | `sha256:19b4089a2942bb2194e8e8e4d636aca18adc8013409b277010f54b5d2360c9e0` · rev `0d1eb7c417db` · version `18.1.0-rc.1` |
| catalogue image | `sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:b65ba98433d5501a57d3777f1c942fdc16ccfd46b254f87a938618e80ab5de61` · rev `0d1eb7c417db` · version `18.1.0-rc.1` |
| live image | `sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:d15f97753182012aeaee3883e0e480a5a3253a8f30f0079503f5f4785c20408d` · rev `0d1eb7c417db` · version `18.1.0-rc.1` |
| time image | `sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:9d7fb6048dcd2867237f7b23fb8f957609389f5845a9378879258c5e56abfbad` · rev `0d1eb7c417db` · version `18.1.0-rc.1` |

- 26 unclaimed diff(s)
- A/A consulted: clean at 2026-12-20T08:31:56.562Z

### 26 unclaimed differences, 2 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 22 | reader, catalogue, live | 22: `catalogue:home`, `live:home`, `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0582-lab-step`, `reader-auth:rule-0582-lab-step-2` and 16 more | reader:course: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `sbom` package bumped (4 packages: `tutors-catalogue`, `tutors-live`, `tutors-reader`, `tutors-time`) | 4 | reader, catalogue, live, time | — | reader: package bumped: tutors-reader 18.0.0 → 18.1.0 |

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0582-signed-in-lab`: Rule 0582 (exercises 0011, 0250, 0252, 0260, 0303, 0330): 4 differences in screenshot
- `rule-0588-content-lock`: Rule 0588 (exercises 0052, 0053, 0054): 3 differences in screenshot
- `rule-0583-presence`: Rule 0583 (exercises 0046, 0064, 0280): 2 differences in screenshot
- `rule-0585-preferences`: Rule 0585 (exercises 0037, 0038, 0039): 2 differences in screenshot
- `rule-0584-quiz-notebook-talk`: Rule 0584 (exercises 0047, 0049, 0050): 1 difference in screenshot
- `rule-0587-calendar-llm`: Rule 0587 (exercises 0042, 0284): 1 difference in screenshot

### Unclaimed differences (26)

| artefact | scope | what changed |
|---|---|---|
| `screenshot` | `reader:course` | reader:course: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader:topic` | reader:topic: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader:lab-step` | reader:lab-step: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader:lab-step-2` | reader:lab-step-2: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `catalogue:home` | catalogue:home: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `live:home` | live:home: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:course` | reader-auth:course: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:topic` | reader-auth:topic: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reference:lab` | reference:lab: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-lecturer-locked` | reader-auth:rule-0588-lecturer-locked: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-student-hidden` | reader-auth:rule-0588-student-hidden: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-student-locked-card` | reader-auth:rule-0588-student-locked-card: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-course` | reader-auth:rule-0582-course: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step` | reader-auth:rule-0582-lab-step: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step-2` | reader-auth:rule-0582-lab-step-2: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step-back` | reader-auth:rule-0582-lab-step-back: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0583-profile-menu` | reader-auth:rule-0583-profile-menu: 0.24% of pixels differ in 445×13 at (392, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0583-online-list` | reader-auth:rule-0583-online-list: 0.21% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: 4.16% of pixels differ in 946×456 at (291, 304) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0585-course-dark` | reader-auth:rule-0585-course-dark: 0.17% of pixels differ in 532×13 at (413, 749) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0585-preferences-after-reload` | reader-auth:rule-0585-preferences-after-reload: 0.22% of pixels differ in 673×417 at (413, 345) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0587-calendar-assessments` | reader-auth:rule-0587-calendar-assessments: 0.21% of pixels differ in 709×393 at (393, 367) (threshold 0.10%) |
| `sbom` | `reader/tutors-reader` | reader: package bumped: tutors-reader 18.0.0 → 18.1.0 |
| `sbom` | `catalogue/tutors-catalogue` | catalogue: package bumped: tutors-catalogue 18.0.0 → 18.1.0 |
| `sbom` | `live/tutors-live` | live: package bumped: tutors-live 18.0.0 → 18.1.0 |
| `sbom` | `time/tutors-time` | time: package bumped: tutors-time 18.0.0 → 18.1.0 |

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
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Claimed differences (52)

| artefact | scope | claimed by |
|---|---|---|
| `dom` | `reader:search` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `reader:search-results` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #) |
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
| `sbom` | `catalogue/login` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `catalogue/node` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `catalogue/passwd` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `live/login` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `live/node` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `live/passwd` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `time/login` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `time/node` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |
| `sbom` | `time/passwd` | PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped |

### Claim hygiene

6 claim(s) cover 45 failing hunk(s): 7.5 hunk(s) per claim, at most 20 under one claim (flagged above 10).

| artefact | scope | hunks | flag |
|---|---|---|---|
| `network` | `GET /_app/immutable/chunks/\{\{hash\}\}.js` | 20 | covers more than 10 hunks |
| `sbom` | `*/{login,node,passwd,source-map-js}` | 13 | covers more than 10 hunks |

A claim states that a difference is intended. One that covers many hunks, or everything, has stopped saying which. Split it, or explain it in the reason.

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 351.1 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 360.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 125 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 107 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 125 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 107 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 310.1 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.3 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 125 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 107 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 324.1 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 125 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 107 advisories, db built 2026-12-20T06:18:31Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 0.75 ms | 1.24 ms |
| b | 600 | 0 | 0 | 0.73 ms | 1.2 ms |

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
- `build-provenance` reader: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.1.0-rc.1
- `build-provenance` catalogue: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.1.0-rc.1
- `build-provenance` live: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.1.0-rc.1
- `build-provenance` time: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.1.0-rc.1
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
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `headers-policy` catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)

</details>

<sub>harness 1.68.2 (da3d943f34ad, contract 1.68.2) · 2026-12-20T19:47:55.632Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×7072, persistence-stub-requests×281, oauth-callback-state×110, media-range-status×37, hashed-assets×21689, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>
