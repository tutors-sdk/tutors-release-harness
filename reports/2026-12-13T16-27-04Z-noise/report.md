## ✅ Release harness — noise — PASS

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:17.1.0` | `quay.io/tutors-sdk/tutors-reader:17.1.0` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:17.1.0` | `quay.io/tutors-sdk/tutors-catalogue:17.1.0` |
| live | `quay.io/tutors-sdk/tutors-live:17.1.0` | `quay.io/tutors-sdk/tutors-live:17.1.0` |
| time | `quay.io/tutors-sdk/tutors-time:17.1.0` | `quay.io/tutors-sdk/tutors-time:17.1.0` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:84aa66d82a6482006b0c92ed6db363ca244c5afea3d5673806560371e062f5c3` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:84aa66d82a6482006b0c92ed6db363ca244c5afea3d5673806560371e062f5c3` · rev `b146cca3900e` · version `17.1.0-rc.1` |
| catalogue image | `sha256:ecd47ce9b7cc160b8a913a31309e3b2aa637933988569d6aaedab3ae5fe78361` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:ecd47ce9b7cc160b8a913a31309e3b2aa637933988569d6aaedab3ae5fe78361` · rev `b146cca3900e` · version `17.1.0-rc.1` |
| live image | `sha256:ca80e0e78a9b225b297ce4ccee1825204cd8fd501f3784829680ac4c0e49a6f9` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:ca80e0e78a9b225b297ce4ccee1825204cd8fd501f3784829680ac4c0e49a6f9` · rev `b146cca3900e` · version `17.1.0-rc.1` |
| time image | `sha256:786e81c15a7a9537d71845df7e46efe49e3706df3c27656ee7d8072ada164b90` · rev `b146cca3900e` · version `17.1.0-rc.1` | `sha256:786e81c15a7a9537d71845df7e46efe49e3706df3c27656ee7d8072ada164b90` · rev `b146cca3900e` · version `17.1.0-rc.1` |

- A/A is clean: the harness may gate releases

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | 14 findings (14 on production too) |
| catalogue | 1 finding (1 on production too) | holds | 14 findings (14 on production too) |
| live | 1 finding (1 on production too) | holds | 14 findings (14 on production too) |
| time | 1 finding (1 on production too) | holds | 14 findings (14 on production too) |

### Informing (100; 100 unclaimed): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

| engine | scope | what it found | level | claimed by |
|---|---|---|---|---|
| `image-hardening` | `reader/unrecorded-base` | reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `catalogue/unrecorded-base` | catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `live/unrecorded-base` | live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `image-hardening` | `time/unrecorded-base` | time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2025-6020` | reader: CVE-2025-6020 (High) in libpam-modules@1.5.2-6+deb12u2, libpam-modules-bin@1.5.2-6+deb12u2, libpam-runtime@1.5.2-6+deb12u2, libpam0g@1.5.2-6+deb12u2 has a fix: 1.5.2-6+deb12u3 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-109518` | reader: CVE-2026-109518 (High) in apt@2.6.1, libapt-pkg6.0@2.6.1 has a fix: 2.6.2 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-123863` | reader: CVE-2026-123863 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-123864` | reader: CVE-2026-123864 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-123865` | reader: CVE-2026-123865 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-123866` | reader: CVE-2026-123866 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-123872` | reader: CVE-2026-123872 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-123874` | reader: CVE-2026-123874 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-126051` | reader: CVE-2026-126051 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-136270` | reader: CVE-2026-136270 (High) in libc-bin@2.36-9+deb12u14, libc6@2.36-9+deb12u14 has a fix: 2.36-9+deb12u15 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-53613` | reader: CVE-2026-53613 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-53615` | reader: CVE-2026-53615 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/CVE-2026-85091` | reader: CVE-2026-85091 (High) in zlib1g@1:1.2.13.dfsg-1 has a fix: 1:1.2.13.dfsg-1+deb12u1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `reader/GHSA-hrxw-jjj6-2g2j` | reader: GHSA-hrxw-jjj6-2g2j (High) in dompurify@3.4.17 has a fix: 3.5.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2025-6020` | catalogue: CVE-2025-6020 (High) in libpam-modules@1.5.2-6+deb12u2, libpam-modules-bin@1.5.2-6+deb12u2, libpam-runtime@1.5.2-6+deb12u2, libpam0g@1.5.2-6+deb12u2 has a fix: 1.5.2-6+deb12u3 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-109518` | catalogue: CVE-2026-109518 (High) in apt@2.6.1, libapt-pkg6.0@2.6.1 has a fix: 2.6.2 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-123863` | catalogue: CVE-2026-123863 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-123864` | catalogue: CVE-2026-123864 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-123865` | catalogue: CVE-2026-123865 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-123866` | catalogue: CVE-2026-123866 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-123872` | catalogue: CVE-2026-123872 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-123874` | catalogue: CVE-2026-123874 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-126051` | catalogue: CVE-2026-126051 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-136270` | catalogue: CVE-2026-136270 (High) in libc-bin@2.36-9+deb12u14, libc6@2.36-9+deb12u14 has a fix: 2.36-9+deb12u15 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-53613` | catalogue: CVE-2026-53613 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-53615` | catalogue: CVE-2026-53615 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/CVE-2026-85091` | catalogue: CVE-2026-85091 (High) in zlib1g@1:1.2.13.dfsg-1 has a fix: 1:1.2.13.dfsg-1+deb12u1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `catalogue/GHSA-hrxw-jjj6-2g2j` | catalogue: GHSA-hrxw-jjj6-2g2j (High) in dompurify@3.4.17 has a fix: 3.5.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2025-6020` | live: CVE-2025-6020 (High) in libpam-modules@1.5.2-6+deb12u2, libpam-modules-bin@1.5.2-6+deb12u2, libpam-runtime@1.5.2-6+deb12u2, libpam0g@1.5.2-6+deb12u2 has a fix: 1.5.2-6+deb12u3 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-109518` | live: CVE-2026-109518 (High) in apt@2.6.1, libapt-pkg6.0@2.6.1 has a fix: 2.6.2 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-123863` | live: CVE-2026-123863 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-123864` | live: CVE-2026-123864 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-123865` | live: CVE-2026-123865 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-123866` | live: CVE-2026-123866 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-123872` | live: CVE-2026-123872 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-123874` | live: CVE-2026-123874 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-126051` | live: CVE-2026-126051 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-136270` | live: CVE-2026-136270 (High) in libc-bin@2.36-9+deb12u14, libc6@2.36-9+deb12u14 has a fix: 2.36-9+deb12u15 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-53613` | live: CVE-2026-53613 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-53615` | live: CVE-2026-53615 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/CVE-2026-85091` | live: CVE-2026-85091 (High) in zlib1g@1:1.2.13.dfsg-1 has a fix: 1:1.2.13.dfsg-1+deb12u1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `live/GHSA-hrxw-jjj6-2g2j` | live: GHSA-hrxw-jjj6-2g2j (High) in dompurify@3.4.17 has a fix: 3.5.0 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2025-6020` | time: CVE-2025-6020 (High) in libpam-modules@1.5.2-6+deb12u2, libpam-modules-bin@1.5.2-6+deb12u2, libpam-runtime@1.5.2-6+deb12u2, libpam0g@1.5.2-6+deb12u2 has a fix: 1.5.2-6+deb12u3 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-109518` | time: CVE-2026-109518 (High) in apt@2.6.1, libapt-pkg6.0@2.6.1 has a fix: 2.6.2 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-123863` | time: CVE-2026-123863 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-123864` | time: CVE-2026-123864 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-123865` | time: CVE-2026-123865 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-123866` | time: CVE-2026-123866 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-123872` | time: CVE-2026-123872 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-123874` | time: CVE-2026-123874 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-126051` | time: CVE-2026-126051 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-136270` | time: CVE-2026-136270 (High) in libc-bin@2.36-9+deb12u14, libc6@2.36-9+deb12u14 has a fix: 2.36-9+deb12u15 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-53613` | time: CVE-2026-53613 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-53615` | time: CVE-2026-53615 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/CVE-2026-85091` | time: CVE-2026-85091 (High) in zlib1g@1:1.2.13.dfsg-1 has a fix: 1:1.2.13.dfsg-1+deb12u1 (production too) | no date set | unclaimed |
| `vuln-ceiling` | `time/GHSA-hrxw-jjj6-2g2j` | time: GHSA-hrxw-jjj6-2g2j (High) in dompurify@3.4.17 has a fix: 3.5.0 (production too) | no date set | unclaimed |
| `replay` | `replay:topic-02 GET {{course}}/tutors.json` | replay:topic-02: request no longer made on b: GET {{course}}/tutors.json | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /_app/immutable/assets/1.{{hash}}.css` | replay:topic-02: request no longer made on b: GET /_app/immutable/assets/1.{{hash}}.css | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /_app/immutable/chunks/{{hash}}.js` | replay:topic-02: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 44× on b | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:topic-02: request no longer made on b: GET /_app/immutable/nodes/1.{{hash}}.js | no date set | unclaimed |
| `replay` | `replay:topic-02 GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100` | replay:topic-02: request no longer made on b: GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /_app/immutable/chunks/{{hash}}.js` | replay:talk-01: GET /_app/immutable/chunks/{{hash}}.js requested 38× on a, 39× on b | no date set | unclaimed |
| `replay` | `replay:talk-01 GET {{course}}/tutors.json` | replay:talk-01: new request on b: GET {{course}}/tutors.json | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /_app/immutable/assets/1.{{hash}}.css` | replay:talk-01: new request on b: GET /_app/immutable/assets/1.{{hash}}.css | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:talk-01: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js | no date set | unclaimed |
| `replay` | `replay:talk-01 GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100` | replay:talk-01: new request on b: GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:note-01 GET {{course}}/tutors.json` | replay:note-01: GET {{course}}/tutors.json requested 1× on a, 2× on b | no date set | unclaimed |
| `replay` | `replay:note-01 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 44× on b | no date set | unclaimed |
| `replay` | `replay:note-01 GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100` | replay:note-01: new request on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `replay` | `replay:note-02 GET {{course}}/tutors.json` | replay:note-02: GET {{course}}/tutors.json requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/assets/1.{{hash}}.css` | replay:note-02: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/chunks/{{hash}}.js` | replay:note-02: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 41× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /_app/immutable/nodes/1.{{hash}}.js` | replay:note-02: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b | no date set | unclaimed |
| `replay` | `replay:note-02 GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100` | replay:note-02: request no longer made on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100 | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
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
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 329.5 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 329.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10 (grype 0.119.0) | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10 (grype 0.119.0) |
| catalogue | manifest | 9 layers, 288.7 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 288.7 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10 (grype 0.119.0) | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10 (grype 0.119.0) |
| live | manifest | 9 layers, 289.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 289.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10 (grype 0.119.0) | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10 (grype 0.119.0) |
| time | manifest | 9 layers, 293.8 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 293.8 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10 (grype 0.119.0) | 132 advisories, db built 2026-12-13T06:22:24Z schema v6.1.10 (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 601 | 0 | 0 | 1.3 ms | 2.52 ms |
| b | 601 | 0 | 0 | 1.13 ms | 2.11 ms |

<details><summary>Informational (116)</summary>

- `runtime` container posture collected for catalogue, live, reader, reader-auth, time on both sides (compose)
- `startup` startup time collected on both sides (compose, 5 restart(s) per app)
- `image-hardening` reader: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` catalogue: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` live: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `image-hardening` time: records no base image (no org.opencontainers.image.base.name label), so a base that moved upstream reads as a rebuild no PR declared (production too)
- `build-provenance` reader: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v17.1.0-rc.1
- `build-provenance` catalogue: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v17.1.0-rc.1
- `build-provenance` live: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v17.1.0-rc.1
- `build-provenance` time: build-provenance holds on b: SLSA provenance v1 by .github/workflows/image-build.yml@refs/tags/v17.1.0-rc.1
- `vuln-ceiling` reader: CVE-2025-6020 (High) in libpam-modules@1.5.2-6+deb12u2, libpam-modules-bin@1.5.2-6+deb12u2, libpam-runtime@1.5.2-6+deb12u2, libpam0g@1.5.2-6+deb12u2 has a fix: 1.5.2-6+deb12u3 (production too)
- `vuln-ceiling` reader: CVE-2026-109518 (High) in apt@2.6.1, libapt-pkg6.0@2.6.1 has a fix: 2.6.2 (production too)
- `vuln-ceiling` reader: CVE-2026-123863 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` reader: CVE-2026-123864 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` reader: CVE-2026-123865 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` reader: CVE-2026-123866 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` reader: CVE-2026-123872 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` reader: CVE-2026-123874 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` reader: CVE-2026-126051 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` reader: CVE-2026-136270 (High) in libc-bin@2.36-9+deb12u14, libc6@2.36-9+deb12u14 has a fix: 2.36-9+deb12u15 (production too)
- `vuln-ceiling` reader: CVE-2026-53613 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too)
- `vuln-ceiling` reader: CVE-2026-53615 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too)
- `vuln-ceiling` reader: CVE-2026-85091 (High) in zlib1g@1:1.2.13.dfsg-1 has a fix: 1:1.2.13.dfsg-1+deb12u1 (production too)
- `vuln-ceiling` reader: GHSA-hrxw-jjj6-2g2j (High) in dompurify@3.4.17 has a fix: 3.5.0 (production too)
- `vuln-ceiling` catalogue: CVE-2025-6020 (High) in libpam-modules@1.5.2-6+deb12u2, libpam-modules-bin@1.5.2-6+deb12u2, libpam-runtime@1.5.2-6+deb12u2, libpam0g@1.5.2-6+deb12u2 has a fix: 1.5.2-6+deb12u3 (production too)
- `vuln-ceiling` catalogue: CVE-2026-109518 (High) in apt@2.6.1, libapt-pkg6.0@2.6.1 has a fix: 2.6.2 (production too)
- `vuln-ceiling` catalogue: CVE-2026-123863 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-123864 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-123865 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-123866 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-123872 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-123874 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-126051 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-136270 (High) in libc-bin@2.36-9+deb12u14, libc6@2.36-9+deb12u14 has a fix: 2.36-9+deb12u15 (production too)
- `vuln-ceiling` catalogue: CVE-2026-53613 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too)
- `vuln-ceiling` catalogue: CVE-2026-53615 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too)
- `vuln-ceiling` catalogue: CVE-2026-85091 (High) in zlib1g@1:1.2.13.dfsg-1 has a fix: 1:1.2.13.dfsg-1+deb12u1 (production too)
- `vuln-ceiling` catalogue: GHSA-hrxw-jjj6-2g2j (High) in dompurify@3.4.17 has a fix: 3.5.0 (production too)
- `vuln-ceiling` live: CVE-2025-6020 (High) in libpam-modules@1.5.2-6+deb12u2, libpam-modules-bin@1.5.2-6+deb12u2, libpam-runtime@1.5.2-6+deb12u2, libpam0g@1.5.2-6+deb12u2 has a fix: 1.5.2-6+deb12u3 (production too)
- `vuln-ceiling` live: CVE-2026-109518 (High) in apt@2.6.1, libapt-pkg6.0@2.6.1 has a fix: 2.6.2 (production too)
- `vuln-ceiling` live: CVE-2026-123863 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` live: CVE-2026-123864 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` live: CVE-2026-123865 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` live: CVE-2026-123866 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` live: CVE-2026-123872 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` live: CVE-2026-123874 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` live: CVE-2026-126051 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` live: CVE-2026-136270 (High) in libc-bin@2.36-9+deb12u14, libc6@2.36-9+deb12u14 has a fix: 2.36-9+deb12u15 (production too)
- `vuln-ceiling` live: CVE-2026-53613 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too)
- `vuln-ceiling` live: CVE-2026-53615 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too)
- `vuln-ceiling` live: CVE-2026-85091 (High) in zlib1g@1:1.2.13.dfsg-1 has a fix: 1:1.2.13.dfsg-1+deb12u1 (production too)
- `vuln-ceiling` live: GHSA-hrxw-jjj6-2g2j (High) in dompurify@3.4.17 has a fix: 3.5.0 (production too)
- `vuln-ceiling` time: CVE-2025-6020 (High) in libpam-modules@1.5.2-6+deb12u2, libpam-modules-bin@1.5.2-6+deb12u2, libpam-runtime@1.5.2-6+deb12u2, libpam0g@1.5.2-6+deb12u2 has a fix: 1.5.2-6+deb12u3 (production too)
- `vuln-ceiling` time: CVE-2026-109518 (High) in apt@2.6.1, libapt-pkg6.0@2.6.1 has a fix: 2.6.2 (production too)
- `vuln-ceiling` time: CVE-2026-123863 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` time: CVE-2026-123864 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` time: CVE-2026-123865 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` time: CVE-2026-123866 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` time: CVE-2026-123872 (High) in node@26.13.0 has a fix: 22.23.5, 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` time: CVE-2026-123874 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` time: CVE-2026-126051 (High) in node@26.13.0 has a fix: 24.22.3, 26.13.1 (production too)
- `vuln-ceiling` time: CVE-2026-136270 (High) in libc-bin@2.36-9+deb12u14, libc6@2.36-9+deb12u14 has a fix: 2.36-9+deb12u15 (production too)
- `vuln-ceiling` time: CVE-2026-53613 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too)
- `vuln-ceiling` time: CVE-2026-53615 (High) in bsdutils@1:2.38.1-5+deb12u3, libblkid1@2.38.1-5+deb12u3, libmount1@2.38.1-5+deb12u3, libsmartcols1@2.38.1-5+deb12u3, libuuid1@2.38.1-5+deb12u3, mount@2.38.1-5+deb12u3, util-linux@2.38.1-5+deb12u3, util-linux-extra@2.38.1-5+deb12u3 has a fix: 2.38.1-5+deb12u4 (production too)
- `vuln-ceiling` time: CVE-2026-85091 (High) in zlib1g@1:1.2.13.dfsg-1 has a fix: 1:1.2.13.dfsg-1+deb12u1 (production too)
- `vuln-ceiling` time: GHSA-hrxw-jjj6-2g2j (High) in dompurify@3.4.17 has a fix: 3.5.0 (production too)
- `replay` replay:topic-02: request no longer made on b: GET {{course}}/tutors.json
- `replay` replay:topic-02: request no longer made on b: GET /_app/immutable/assets/1.{{hash}}.css
- `replay` replay:topic-02: GET /_app/immutable/chunks/{{hash}}.js requested 45× on a, 44× on b
- `replay` replay:topic-02: request no longer made on b: GET /_app/immutable/nodes/1.{{hash}}.js
- `replay` replay:topic-02: request no longer made on b: GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100
- `replay` replay:talk-01: GET /_app/immutable/chunks/{{hash}}.js requested 38× on a, 39× on b
- `replay` replay:talk-01: new request on b: GET {{course}}/tutors.json
- `replay` replay:talk-01: new request on b: GET /_app/immutable/assets/1.{{hash}}.css
- `replay` replay:talk-01: new request on b: GET /_app/immutable/nodes/1.{{hash}}.js
- `replay` replay:talk-01: new request on b: GET /topic/localhost:8080/unit-1/topic-02/__data.json?x-sveltekit-invalidated=100
- `replay` replay:note-01: GET {{course}}/tutors.json requested 1× on a, 2× on b
- `replay` replay:note-01: GET /_app/immutable/chunks/{{hash}}.js requested 41× on a, 44× on b
- `replay` replay:note-01: new request on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100
- `replay` replay:note-02: GET {{course}}/tutors.json requested 2× on a, 1× on b
- `replay` replay:note-02: GET /_app/immutable/assets/1.{{hash}}.css requested 2× on a, 1× on b
- `replay` replay:note-02: GET /_app/immutable/chunks/{{hash}}.js requested 42× on a, 41× on b
- `replay` replay:note-02: GET /_app/immutable/nodes/1.{{hash}}.js requested 2× on a, 1× on b
- `replay` replay:note-02: request no longer made on b: GET /note/localhost:8080/unit-1/topic-01/note-01/__data.json?x-sveltekit-invalidated=100
- `slo` reader-availability: 100.0% of 62 reader requests not 5xx on b (its /metrics across the journeys), objective 99.90% (harness floor): holds
- `slo` reader-availability: 100.0% of 601 reader requests not 5xx on b (the k6 load leg), objective 99.90% (harness floor): holds
- `slo` reader-latency: 100.0% of 62 reader requests under 1s on b (its /metrics across the journeys), objective 99.0% (harness floor): holds
- `slo` reader-latency: 100.0% of 601 reader requests under 1s on b (the k6 load leg), objective 99.0% (harness floor): holds
- `slo` catalogue-availability: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` catalogue-latency: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-availability: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` live-latency: not evaluated on b: 5 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-availability: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `slo` time-latency: not evaluated on b: 0 request(s) from its /metrics across the journeys, fewer than 20
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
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
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)

</details>

<sub>harness 1.66.0 (b098dc070386, contract 1.66.0) · 2026-12-13T16:27:04.835Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×6947, persistence-stub-requests×290, oauth-callback-state×110, media-range-status×41, chromium-compute-pressure-policy×1, hashed-assets×20786, footer-tutors-version×838, transport-length×272, transport-connection×272, transport-keepalive×272</sub>
