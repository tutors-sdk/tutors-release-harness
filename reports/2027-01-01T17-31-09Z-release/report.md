## ❌ Release harness — release — FAIL

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.1.0@sha256:dc1a87f887f56ab77ecfb447f9c76d815d71277603123b1dd44d9588e7aa5dd8` | `quay.io/tutors-sdk/tutors-reader:18.2.0-rc.1@sha256:a0c32e3827422bf52cda381528c77576bb16b794cdf173f4801ddce8c0ad11a8` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.1.0@sha256:56d1a1f56e702537bf60a56c97da24e5ea9ef189f4a9193b31ef3dfed7bd6670` | `quay.io/tutors-sdk/tutors-catalogue:18.2.0-rc.1@sha256:c79fdf37c4e5c0c61414c3fc24d9c8b802f6549906ba6da96184129954eb7513` |
| live | `quay.io/tutors-sdk/tutors-live:18.1.0@sha256:f6413c95268256a849c7623187b12ad12c99129aa8ebfddf1d11f7b15234ac72` | `quay.io/tutors-sdk/tutors-live:18.2.0-rc.1@sha256:433139369e7a820cdba76779317814a83064f72899cbff79f59602f3e8345cd3` |
| time | `quay.io/tutors-sdk/tutors-time:18.1.0@sha256:3090d51571fdb05c2c37fae800514a6fbd57c3ed7f07f095e3efeacdd161e8c5` | `quay.io/tutors-sdk/tutors-time:18.2.0-rc.1@sha256:2ec377c02a647ad0bc15e1efb82fd9260a3e95c9fa4ec864133455d10f931cb6` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:dc1a87f887f56ab77ecfb447f9c76d815d71277603123b1dd44d9588e7aa5dd8` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:a0c32e3827422bf52cda381528c77576bb16b794cdf173f4801ddce8c0ad11a8` · rev `f57f2e23ba50` · version `18.2.0-rc.1` |
| catalogue image | `sha256:56d1a1f56e702537bf60a56c97da24e5ea9ef189f4a9193b31ef3dfed7bd6670` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:c79fdf37c4e5c0c61414c3fc24d9c8b802f6549906ba6da96184129954eb7513` · rev `f57f2e23ba50` · version `18.2.0-rc.1` |
| live image | `sha256:f6413c95268256a849c7623187b12ad12c99129aa8ebfddf1d11f7b15234ac72` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:433139369e7a820cdba76779317814a83064f72899cbff79f59602f3e8345cd3` · rev `f57f2e23ba50` · version `18.2.0-rc.1` |
| time image | `sha256:3090d51571fdb05c2c37fae800514a6fbd57c3ed7f07f095e3efeacdd161e8c5` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:2ec377c02a647ad0bc15e1efb82fd9260a3e95c9fa4ec864133455d10f931cb6` · rev `f57f2e23ba50` · version `18.2.0-rc.1` |

- 24 unclaimed diff(s)
- A/A consulted: clean at 2027-01-01T10:12:29.791Z

### 24 unclaimed differences, 2 causes

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `screenshot` #% of pixels differ in #×# at (#, #) (threshold #%) | 20 | reader, catalogue, live | 20: `catalogue:home`, `live:home`, `reader-auth:course`, `reader-auth:rule-0582-course`, `reader-auth:rule-0582-lab-step`, `reader-auth:rule-0582-lab-step-2` and 14 more | reader:course: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `sbom` package bumped (4 packages: `tutors-catalogue`, `tutors-live`, `tutors-reader`, `tutors-time`) | 4 | reader, catalogue, live, time | — | reader: package bumped: tutors-reader 18.1.0 → 18.2.0 |

The behaviour behind these Rules moved: their journeys' pages or ledgers differ:

- `rule-0582-signed-in-lab`: Rule 0582 (exercises 0011, 0250, 0252, 0260, 0303, 0330): 4 differences in screenshot
- `rule-0588-content-lock`: Rule 0588 (exercises 0052, 0053, 0054): 3 differences in screenshot
- `rule-0583-presence`: Rule 0583 (exercises 0046, 0064, 0280): 2 differences in screenshot
- `rule-0584-quiz-notebook-talk`: Rule 0584 (exercises 0047, 0049, 0050): 1 difference in screenshot
- `rule-0587-calendar-llm`: Rule 0587 (exercises 0042, 0284): 1 difference in screenshot

### Unclaimed differences (24)

| artefact | scope | what changed |
|---|---|---|
| `screenshot` | `reader:course` | reader:course: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader:topic` | reader:topic: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader:lab-step` | reader:lab-step: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader:lab-step-2` | reader:lab-step-2: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `catalogue:home` | catalogue:home: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `live:home` | live:home: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:course` | reader-auth:course: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:topic` | reader-auth:topic: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reference:lab` | reference:lab: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-lecturer-locked` | reader-auth:rule-0588-lecturer-locked: 0.32% of pixels differ in 571×486 at (393, 274) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-student-hidden` | reader-auth:rule-0588-student-hidden: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0588-student-locked-card` | reader-auth:rule-0588-student-locked-card: 0.32% of pixels differ in 571×486 at (393, 274) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-course` | reader-auth:rule-0582-course: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step` | reader-auth:rule-0582-lab-step: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step-2` | reader-auth:rule-0582-lab-step-2: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0582-lab-step-back` | reader-auth:rule-0582-lab-step-back: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0583-profile-menu` | reader-auth:rule-0583-profile-menu: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0583-online-list` | reader-auth:rule-0583-online-list: 0.21% of pixels differ in 443×13 at (394, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0584-notebook-cell-2` | reader-auth:rule-0584-notebook-cell-2: 0.24% of pixels differ in 444×13 at (393, 747) (threshold 0.10%) |
| `screenshot` | `reader-auth:rule-0587-calendar-assessments` | reader-auth:rule-0587-calendar-assessments: 0.21% of pixels differ in 443×13 at (394, 747) (threshold 0.10%) |
| `sbom` | `reader/tutors-reader` | reader: package bumped: tutors-reader 18.1.0 → 18.2.0 |
| `sbom` | `catalogue/tutors-catalogue` | catalogue: package bumped: tutors-catalogue 18.1.0 → 18.2.0 |
| `sbom` | `live/tutors-live` | live: package bumped: tutors-live 18.1.0 → 18.2.0 |
| `sbom` | `time/tutors-time` | time: package bumped: tutors-time 18.1.0 → 18.2.0 |

<details><summary>Detail of 20 difference(s)</summary>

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

`screenshot` `reader-auth:rule-0587-calendar-assessments`

```
diff image: diff/rule-0587-calendar-llm-1/reader-auth_rule-0587-calendar-assessments.png
```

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
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Claimed differences (50)

| artefact | scope | claimed by |
|---|---|---|
| `dom` | `time-auth:rule-0590-medians` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `time-auth:rule-0590-calendar-byweek` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `time-auth:rule-0590-calendar-byday` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `time-auth:rule-0591-lab-bylab` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `time-auth:rule-0591-lab-bystep` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `time-auth:rule-0591-learning-records` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `time-auth:rule-0591-student` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) |
| `dom` | `reader-auth:rule-0585-preferences-after-reload` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) |
| `screenshot` | `time-auth:rule-0590-medians` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) |
| `screenshot` | `time-auth:rule-0590-calendar-byweek` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) |
| `screenshot` | `time-auth:rule-0590-calendar-byday` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) |
| `screenshot` | `time-auth:rule-0591-lab-bylab` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) |
| `screenshot` | `time-auth:rule-0591-lab-bystep` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) |
| `screenshot` | `time-auth:rule-0591-learning-records` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) |
| `screenshot` | `time-auth:rule-0591-student` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, declared in the CHANGELOG line: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, declared in the CHANGELOG line: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, declared in the CHANGELOG line: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, declared in the CHANGELOG line: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, declared in the CHANGELOG line: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, declared in the CHANGELOG line: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /_app/immutable/chunks/{{hash}}.js` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, declared in the CHANGELOG line: network: GET {{asset}} requested #× on a, #× on b |
| `network` | `GET /whiteboard-lib/assets/Assistant-Bold-gm-uSS1B.woff2` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/assets/Assistant-Medium-DrcxCXg3.woff2` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/assets/Assistant-Regular-DVxZuzxb.woff2` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/chunks/directory-open-01563666-D4xXyWb_.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/chunks/en-B4ZKOASM-ChUJlyYI.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/chunks/file-open-7c801643-DZtJT5zp.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/chunks/file-save-3189631c-CO9S4HFW.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/chunks/prod--upHnhB8.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/chunks/rolldown-runtime-COiEfhsA.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/chunks/roundRect-D01gJrlt.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/editor.css` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/editor.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `network` | `GET /whiteboard-lib/viewer.js` | CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) |
| `focus` | `time-auth:rule-0590-medians` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: focus: keyboard order changed (# stops on a, # on b) |
| `focus` | `time-auth:rule-0590-calendar-byweek` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: focus: keyboard order changed (# stops on a, # on b) |
| `focus` | `time-auth:rule-0590-calendar-byday` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: focus: keyboard order changed (# stops on a, # on b) |
| `focus` | `time-auth:rule-0591-lab-bylab` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: focus: keyboard order changed (# stops on a, # on b) |
| `focus` | `time-auth:rule-0591-lab-bystep` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: focus: keyboard order changed (# stops on a, # on b) |
| `focus` | `time-auth:rule-0591-learning-records` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: focus: keyboard order changed (# stops on a, # on b) |
| `focus` | `time-auth:rule-0591-student` | PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: focus: keyboard order changed (# stops on a, # on b) |
| `sbom` | `reader/entities` | PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped |
| `sbom` | `reader/parse5` | PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped |
| `sbom` | `catalogue/entities` | PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped |
| `sbom` | `catalogue/parse5` | PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped |
| `sbom` | `live/entities` | PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped |
| `sbom` | `live/parse5` | PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped |
| `sbom` | `time/entities` | PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped |
| `sbom` | `time/parse5` | PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped |

### Claim hygiene

18 claim(s) cover 50 failing hunk(s): 2.78 hunk(s) per claim, at most 8 under one claim (flagged above 10).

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
| a | 601 | 0 | 0 | 1.26 ms | 1.89 ms |
| b | 600 | 0 | 0 | 1.29 ms | 2.09 ms |

<details><summary>Informational (74)</summary>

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
- `build-provenance` reader: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.2.0-rc.1
- `build-provenance` catalogue: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.2.0-rc.1
- `build-provenance` live: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.2.0-rc.1
- `build-provenance` time: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v18.2.0-rc.1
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
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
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

<sub>harness 1.69.3 (219e5e06c271, contract 1.69.2) · 2027-01-01T17:31:09.743Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×6275, persistence-stub-requests×274, oauth-callback-state×110, media-range-status×41, hashed-assets×22171, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>
