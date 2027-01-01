## ✅ Release harness — upgrade — PASS

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.1.0` | `quay.io/tutors-sdk/tutors-reader:sha-0d4e5cb` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.1.0` | `quay.io/tutors-sdk/tutors-catalogue:sha-0d4e5cb` |
| live | `quay.io/tutors-sdk/tutors-live:18.1.0` | `quay.io/tutors-sdk/tutors-live:sha-0d4e5cb` |
| time | `quay.io/tutors-sdk/tutors-time:18.1.0` | `quay.io/tutors-sdk/tutors-time:sha-0d4e5cb` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:dc1a87f887f56ab77ecfb447f9c76d815d71277603123b1dd44d9588e7aa5dd8` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:c8de529a8a71054466fda9715beb074f91458934ac44b9c46b0646fc04a39aab` · rev `0d4e5cb45c8f` · version `sha-0d4e5cb` |
| catalogue image | `sha256:56d1a1f56e702537bf60a56c97da24e5ea9ef189f4a9193b31ef3dfed7bd6670` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:40210da59bbb70e76fed37d4e3f1a4954f1d3f0a4ee37762f571c648cd0db014` · rev `0d4e5cb45c8f` · version `sha-0d4e5cb` |
| live image | `sha256:f6413c95268256a849c7623187b12ad12c99129aa8ebfddf1d11f7b15234ac72` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:fce297411c6cded7ba7b26f1ab1bf84c54860cddade45ff2029a210ddc4278fd` · rev `0d4e5cb45c8f` · version `sha-0d4e5cb` |
| time image | `sha256:3090d51571fdb05c2c37fae800514a6fbd57c3ed7f07f095e3efeacdd161e8c5` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:77b49ef3376fdbdf087f719b766d1bb6db60e2ac18d9040c0dae9571ee085677` · rev `0d4e5cb45c8f` · version `sha-0d4e5cb` |

- the candidate rolled in under load with no failed request
- 8 difference(s) between a and b outside the rollout, judged by release mode
- NOT COLLECTED: vulns of reader, catalogue, live, time on side a: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- NOT COLLECTED: vulns of reader, catalogue, live, time on side b: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)

### 8 unclaimed differences, 1 cause

Folded by kind across apps, pages and packages. Read beside the verdict; it never changes it.

| cause | differences | apps | pages | example |
|---|---|---|---|---|
| `sbom` package bumped (2 packages: `entities`, `parse5`) | 8 | reader, catalogue, live, time | — | reader: package bumped: entities 8.1.0 → 9.0.0 |

### Unclaimed differences (8)

| artefact | scope | what changed |
|---|---|---|
| `sbom` | `reader/entities` | reader: package bumped: entities 8.1.0 → 9.0.0 |
| `sbom` | `reader/parse5` | reader: package bumped: parse5 8.0.1 → 8.1.1 |
| `sbom` | `catalogue/entities` | catalogue: package bumped: entities 8.1.0 → 9.0.0 |
| `sbom` | `catalogue/parse5` | catalogue: package bumped: parse5 8.0.1 → 8.1.1 |
| `sbom` | `live/entities` | live: package bumped: entities 8.1.0 → 9.0.0 |
| `sbom` | `live/parse5` | live: package bumped: parse5 8.0.1 → 8.1.1 |
| `sbom` | `time/entities` | time: package bumped: entities 8.1.0 → 9.0.0 |
| `sbom` | `time/parse5` | time: package bumped: parse5 8.0.1 → 8.1.1 |

Claim each one in the release's `claims.yaml` with the Rule or changelog entry that intends it, or fix it.

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | not evaluated |
| catalogue | 1 finding (1 on production too) | holds | not evaluated |
| live | 1 finding (1 on production too) | holds | not evaluated |
| time | 1 finding (1 on production too) | holds | not evaluated |

### Informing (5; 5 unclaimed): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

| engine | scope | what it found | level | claimed by |
|---|---|---|---|---|
| `image-hardening` | `reader/unrecorded-base` | reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `catalogue/unrecorded-base` | catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `live/unrecorded-base` | live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `time/unrecorded-base` | time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `asset-graph` | `reader` | reader: the asset graph changed: 123 → 123 immutable requests (JS 104 → 104, CSS 19 → 19), 702 KB → 714 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 119.4 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 119.4 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | **NOT COLLECTED: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)** | **NOT COLLECTED: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)** |
| catalogue | manifest | 9 layers, 105.2 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 105.2 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | **NOT COLLECTED: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)** | **NOT COLLECTED: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)** |
| live | manifest | 9 layers, 105.3 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 105.3 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | **NOT COLLECTED: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)** | **NOT COLLECTED: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)** |
| time | manifest | 9 layers, 105.5 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 105.6 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | **NOT COLLECTED: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)** | **NOT COLLECTED: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)** |

### Upgrade rehearsal (compose)

| upstream | requests | failed | 5xx | p95 |
|---|---|---|---|---|
| a | 300 | 0 | 0 | 4.2 ms |
| b | 600 | 0 | 0 | 3.5 ms |
| **all** | 900 | 0 | 0 | switched at 17.4 s |

<details><summary>Informational (56)</summary>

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
- `vulns` NOT COLLECTED: vulns of reader on both sides: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- `vulns` NOT COLLECTED: vulns of catalogue on both sides: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- `vulns` NOT COLLECTED: vulns of live on both sides: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- `vulns` NOT COLLECTED: vulns of time on both sides: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- `runtime` container posture collected for catalogue, live, reader, reader-auth, time on both sides (compose)
- `startup` NOT COLLECTED: startup time on side a: switched off with --startup-restarts 0
- `startup` NOT COLLECTED: startup time on side b: switched off with --startup-restarts 0
- `image-hardening` reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `build-provenance` reader: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/heads/main
- `build-provenance` catalogue: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/heads/main
- `build-provenance` live: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/heads/main
- `build-provenance` time: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/heads/main
- `vuln-ceiling` reader: vuln-ceiling could not be evaluated on b: no vulnerability scan: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- `vuln-ceiling` catalogue: vuln-ceiling could not be evaluated on b: no vulnerability scan: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- `vuln-ceiling` live: vuln-ceiling could not be evaluated on b: no vulnerability scan: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- `vuln-ceiling` time: vuln-ceiling could not be evaluated on b: no vulnerability scan: grype is not installed (https://github.com/anchore/grype#installation, or set HARNESS_VULN_CMD to another scanner, e.g. trivy)
- `asset-graph` reader: the asset graph changed: 123 → 123 immutable requests (JS 104 → 104, CSS 19 → 19), 702 KB → 714 KB; 0 network and 0 headers difference(s) are this churn
- `slo` reader-availability: not evaluated on b: 2 request(s) from its /metrics across the journeys, fewer than 20
- `slo` reader-latency: not evaluated on b: 2 request(s) from its /metrics across the journeys, fewer than 20
- `slo` catalogue-availability: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` catalogue-latency: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-availability: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-latency: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-availability: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-latency: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `secrets-in-response` secrets-in-response holds on b: no secret-shaped value in the accessibility tree, document headers, response URLs, console or HTML and JSON bodies of 5 page capture(s)
- `upgrade` 900 requests through the rollout, none failed; switched at 17.4s

</details>

<sub>harness 1.69.3 (219e5e06c271, contract 1.69.2) · 2027-01-01T10:17:21.128Z · clock 2026-09-16T09:05:00.000Z · 1 run(s) · masks fired: response-date×4, request-id×4, etag×4, metrics-process×599, metrics-timing-histograms×32, third-party-requests×61, hashed-assets×246, footer-tutors-version×20, transport-length×4, transport-connection×4, transport-keepalive×4</sub>
