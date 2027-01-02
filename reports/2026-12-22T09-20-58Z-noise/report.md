## ✅ Release harness — noise — PASS

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.0.0` | `quay.io/tutors-sdk/tutors-reader:18.0.0` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.0.0` | `quay.io/tutors-sdk/tutors-catalogue:18.0.0` |
| live | `quay.io/tutors-sdk/tutors-live:18.0.0` | `quay.io/tutors-sdk/tutors-live:18.0.0` |
| time | `quay.io/tutors-sdk/tutors-time:18.0.0` | `quay.io/tutors-sdk/tutors-time:18.0.0` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` · rev `0d83a7c25e59` · version `18.0.0` | `sha256:8da4f2fa4a464c71a1577a80dd2f253f02f89f73eabaff8a81f1ff41dca6c5c3` · rev `0d83a7c25e59` · version `18.0.0` |
| catalogue image | `sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:53c906238539cea748c8d5030643cc30af8e6dc88904d1a8f093d37963e7b229` · rev `0d83a7c25e59` · version `18.0.0-rc.1` |
| live image | `sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:819daf9a5fd6f5774d961709b9c23096b100fc658f91d4443c7dd7ec1febf207` · rev `0d83a7c25e59` · version `18.0.0-rc.1` |
| time image | `sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` · rev `0d83a7c25e59` · version `18.0.0-rc.1` | `sha256:2822cfcb89c346cbf92464c0ec336f3aa72bf62da376f8651e46b4af709a81b9` · rev `0d83a7c25e59` · version `18.0.0-rc.1` |

- A/A is clean: the harness may gate releases

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | 7 findings (7 on production too) |
| catalogue | 1 finding (1 on production too) | holds | 7 findings (7 on production too) |
| live | 1 finding (1 on production too) | holds | 7 findings (7 on production too) |
| time | 1 finding (1 on production too) | holds | 7 findings (7 on production too) |

### Informing (54; 54 unclaimed): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

| engine | scope | what it found | level | claimed by |
|---|---|---|---|---|
| `image-hardening` | `reader/unrecorded-base` | reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `catalogue/unrecorded-base` | catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `live/unrecorded-base` | live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `time/unrecorded-base` | time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-143941` | reader: CVE-2026-143941 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-143942` | reader: CVE-2026-143942 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-143943` | reader: CVE-2026-143943 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-143945` | reader: CVE-2026-143945 (Critical) in node@26.13.1 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-143948` | reader: CVE-2026-143948 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-150246` | reader: CVE-2026-150246 (High) in login@1:4.13+dfsg1-1+deb12u2, passwd@1:4.13+dfsg1-1+deb12u2 has a fix: 1:4.13.1+dfsg1-0+deb12u1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/GHSA-wp8c-jm64-5g84` | reader: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-143941` | catalogue: CVE-2026-143941 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-143942` | catalogue: CVE-2026-143942 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-143943` | catalogue: CVE-2026-143943 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-143945` | catalogue: CVE-2026-143945 (Critical) in node@26.13.1 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-143948` | catalogue: CVE-2026-143948 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-150246` | catalogue: CVE-2026-150246 (High) in login@1:4.13+dfsg1-1+deb12u2, passwd@1:4.13+dfsg1-1+deb12u2 has a fix: 1:4.13.1+dfsg1-0+deb12u1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/GHSA-wp8c-jm64-5g84` | catalogue: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-143941` | live: CVE-2026-143941 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-143942` | live: CVE-2026-143942 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-143943` | live: CVE-2026-143943 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-143945` | live: CVE-2026-143945 (Critical) in node@26.13.1 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-143948` | live: CVE-2026-143948 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-150246` | live: CVE-2026-150246 (High) in login@1:4.13+dfsg1-1+deb12u2, passwd@1:4.13+dfsg1-1+deb12u2 has a fix: 1:4.13.1+dfsg1-0+deb12u1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/GHSA-wp8c-jm64-5g84` | live: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-143941` | time: CVE-2026-143941 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-143942` | time: CVE-2026-143942 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-143943` | time: CVE-2026-143943 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-143945` | time: CVE-2026-143945 (Critical) in node@26.13.1 has a fix: 26.15.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-143948` | time: CVE-2026-143948 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-150246` | time: CVE-2026-150246 (High) in login@1:4.13+dfsg1-1+deb12u2, passwd@1:4.13+dfsg1-1+deb12u2 has a fix: 1:4.13.1+dfsg1-0+deb12u1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/GHSA-wp8c-jm64-5g84` | time: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 351.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11 (grype 0.119.0) | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11 (grype 0.119.0) |
| catalogue | manifest | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 309.8 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11 (grype 0.119.0) | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11 (grype 0.119.0) |
| live | manifest | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 310.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11 (grype 0.119.0) | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11 (grype 0.119.0) |
| time | manifest | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 314.9 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11 (grype 0.119.0) | 127 advisories, db built 2026-12-22T06:20:55Z schema v6.1.11 (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 600 | 0 | 0 | 1.72 ms | 2.86 ms |
| b | 601 | 0 | 0 | 1.72 ms | 3.02 ms |

<details><summary>Informational (70)</summary>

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
- `vuln-ceiling` reader: CVE-2026-143941 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` reader: CVE-2026-143942 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` reader: CVE-2026-143943 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` reader: CVE-2026-143945 (Critical) in node@26.13.1 has a fix: 26.15.1 (production too)
- `vuln-ceiling` reader: CVE-2026-143948 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` reader: CVE-2026-150246 (High) in login@1:4.13+dfsg1-1+deb12u2, passwd@1:4.13+dfsg1-1+deb12u2 has a fix: 1:4.13.1+dfsg1-0+deb12u1 (production too)
- `vuln-ceiling` reader: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-143941 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` catalogue: CVE-2026-143942 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` catalogue: CVE-2026-143943 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` catalogue: CVE-2026-143945 (Critical) in node@26.13.1 has a fix: 26.15.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-143948 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` catalogue: CVE-2026-150246 (High) in login@1:4.13+dfsg1-1+deb12u2, passwd@1:4.13+dfsg1-1+deb12u2 has a fix: 1:4.13.1+dfsg1-0+deb12u1 (production too)
- `vuln-ceiling` catalogue: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` live: CVE-2026-143941 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` live: CVE-2026-143942 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` live: CVE-2026-143943 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` live: CVE-2026-143945 (Critical) in node@26.13.1 has a fix: 26.15.1 (production too)
- `vuln-ceiling` live: CVE-2026-143948 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` live: CVE-2026-150246 (High) in login@1:4.13+dfsg1-1+deb12u2, passwd@1:4.13+dfsg1-1+deb12u2 has a fix: 1:4.13.1+dfsg1-0+deb12u1 (production too)
- `vuln-ceiling` live: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` time: CVE-2026-143941 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` time: CVE-2026-143942 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` time: CVE-2026-143943 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` time: CVE-2026-143945 (Critical) in node@26.13.1 has a fix: 26.15.1 (production too)
- `vuln-ceiling` time: CVE-2026-143948 (High) in node@26.13.1 has a fix: 22.24.0, 24.24.0, 26.15.0 (production too)
- `vuln-ceiling` time: CVE-2026-150246 (High) in login@1:4.13+dfsg1-1+deb12u2, passwd@1:4.13+dfsg1-1+deb12u2 has a fix: 1:4.13.1+dfsg1-0+deb12u1 (production too)
- `vuln-ceiling` time: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `slo` reader-availability: 100.0% of 31 reader requests not 5xx on b (its /metrics across the journeys), objective 99.90% (harness floor): holds
- `slo` reader-availability: 100.0% of 601 reader requests not 5xx on b (the k6 load leg), objective 99.90% (harness floor): holds
- `slo` reader-latency: 100.0% of 31 reader requests under 1s on b (its /metrics across the journeys), objective 99.0% (harness floor): holds
- `slo` reader-latency: 100.0% of 601 reader requests under 1s on b (the k6 load leg), objective 99.0% (harness floor): holds
- `slo` catalogue-availability: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` catalogue-latency: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-availability: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-latency: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-availability: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-latency: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)

</details>

<sub>harness 1.68.2 (da3d943f34ad, contract 1.68.2) · 2026-12-22T09:20:58.364Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×6979, persistence-stub-requests×290, oauth-callback-state×110, media-range-status×42, hashed-assets×21242, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>
