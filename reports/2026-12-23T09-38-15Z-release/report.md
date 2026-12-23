## Release gate: sha-3599bee beside 18.1.0

**Gate: PASS**

#### New since the last forecast

**0 new, 0 gone** in the unclaimed set since the forecast of 2026-12-22T09:50:01.237Z (`sha-3599bee`), beside the same baseline `18.1.0`. The previous forecast was judged by harness 1.68.2, this one by 1.69.0: a harness change can move differences too.

**RCS 53 Red: hold, open a 5 Whys, do not re-run hoping for a better number**

#### Claims owed

None: no unclaimed difference.

weighted mean 53.00 over 8 of 8 dimensions measured (weight 100 of 100, renormalised).

| dimension | weight | score | floor | where it lost points |
| --- | --- | --- | --- | --- |
| Claim coverage | 20 | **5** | **breached** | −15 stale claim network GET /_app/immutable/chunks/\{\{hash\}\}.js: matched nothing (PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b); −15 stale claim sbom */{login,node,passwd,source-map-js}: matched nothing (PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped); −15 stale claim axe reader-auth:{course,rule-0582-course,rule-0583-profile-menu,rule-0588-lecturer-locked,rule-0588-student-locked-card}: matched nothing (PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b); −15 stale claim dom {reader-auth:rule-0585-preferences-after-reload,reader:search,reader:search-results}: matched nothing (PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #)); −15 stale claim network POST /api/analytics: matched nothing (PR #697 (fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)) made it, declared in the CHANGELOG line: network: POST /api/analytics requested #× on a, #× on b); −15 stale claim persistence rule-0583-presence/record_page_view: matched nothing (PR #697 (fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)) made it, declared in the CHANGELOG line: persistence: RPC record_page_view — # row(s) on a, # on b); −5 claim screenshot {catalogue:home,live:home,reader-auth:course,reader-auth:rule-0582-course,reader-auth:rule-0582-lab-step,reader-auth:rule-0582-lab-step-2,reader-auth:rule-0582-lab-step-back,reader-auth:rule-0583-online-list,reader-auth:rule-0583-profile-menu,reader-auth:rule-0585-course-dark,reader-auth:rule-0588-lecturer-locked,reader-auth:rule-0588-student-hidden,reader-auth:rule-0588-student-locked-card,reader-auth:topic,reader:course,reader:lab-step,reader:lab-step-2,reader:topic,reference:lab} covers 19 hunks at once (not narrow) |
| Noise health | 15 | **80** |  | −5 mask realtime-rest-fallback-warning fired nothing in this run (a mask that never fires is a mask to delete); −5 mask chromium-compute-pressure-policy fired nothing in this run (a mask that never fires is a mask to delete); −5 mask course-media-http2-reset fired nothing in this run (a mask that never fires is a mask to delete); −5 mask transport-encoding fired nothing in this run (a mask that never fires is a mask to delete) (and 1 more like it, not counted again) |
| Statistical margin | 10 | **100** |  | — |
| Rehearsals | 10 | **100** |  | — |
| Test signal | 15 | **0** | **breached** | −30 mutation score 72.73% on @tutors/i18n, below 80%; −30 mutation score 46.15% on @tutors/themes, below 80%; −30 mutation score 72.5% on @tutors/tutors-cli, below 80%; −30 mutation score 57.08% on @tutors/ui-navigators, below 80%; −30 mutation score 27.85% on @tutors/ui-primitives, below 80% |
| Requirements traceability | 10 | **0** |  | −10 claim 1 (migration tutors-connect-users:anon_*) names #321, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 2 (migration learning_records:anon_*) names #321, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 3 (migration calendar:anon_*) names #321, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 4 (migration tutors-connect-latest:anon_insert) names #321, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 5 (migration tutors-connect-latest:anon_update) names #321, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 6 (migration tutors-connect-courses:anon_insert) names #321, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 7 (migration tutors-connect-courses:anon_update) names #321, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 8 (migration tutors-connect-courses:anon_delete) names #321, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 9 (network GET /_app/immutable/chunks/\{\{hash\}\}.js) names #654, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 10 (sbom */{login,node,passwd,source-map-js}) names #652, #681, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 11 (axe reader-auth:{course,rule-0582-course,rule-0583-profile-menu,rule-0588-lecturer-locked,rule-0588-student-locked-card}) names #646, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 12 (dom {reader-auth:rule-0585-preferences-after-reload,reader:search,reader:search-results}) names #654, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 13 (network POST /api/analytics) names #697, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry; −10 claim 14 (persistence rule-0583-presence/record_page_view) names #697, not between 18.1.0 and 3599bee1bd55db244d79a278ecff239b874afb89 traces to no changelog entry |
| Change risk | 15 | **100** |  | — |
| Post-deploy history | 5 | **100** |  | — |

_Visual management: never an input to the gate or the exit code. Every deduction names its evidence in confidence.json._

#### Change risk per PR

**Change risk 100 (100 − 0), v18.1.0..3599bee1bd55db244d79a278ecff239b874afb89: 0 of 0 PRs carry a finding.**

| PR | title | churn | files | hotspots | tests ÷ production | reviewed | first contribution | points | where the points went |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

- churn: reader 2 (median 868.5), catalogue 2 (median 44), live 2 (median 29), time 2 (median 44)
- hotspots: 56 file(s) changed in 3+ of the last 6 releases; touched this release: none
- ownership: no file with 3+ authors
- orphans: 0 diff(s) with no changelog entry (pnpm release:changelog --json); entries not measured (CHANGELOG.md at 3599bee1bd55db244d79a278ecff239b874afb89 has no "### v3599bee1bd55db244d79a278ecff239b874afb89" entries under a product section)
- tests: no production lines changed
- reviews: 0 approved, 0 not
- dependencies: no major bump; 0 new direct dependencies

Not measured: orphan entries (a changelog entry with no diff) (CHANGELOG.md at 3599bee1bd55db244d79a278ecff239b874afb89 has no "### v3599bee1bd55db244d79a278ecff239b874afb89" entries under a product section).

_Contributor lines are for trends and glances, never for reviewing people: a first contribution is a fact and costs nothing on its own. Every deduction, with the PR, the file and the link, is in changes.json._

2026-12-23T09:38:15.787Z — exit code **0**

| step | result | report |
| --- | --- | --- |
| release | PASS |  |

<details><summary>release: PASS</summary>

## ✅ Release harness — release — PASS

| | a | b |
|---|---|---|
| reader | `quay.io/tutors-sdk/tutors-reader:18.1.0` | `quay.io/tutors-sdk/tutors-reader:sha-3599bee` |
| catalogue | `quay.io/tutors-sdk/tutors-catalogue:18.1.0` | `quay.io/tutors-sdk/tutors-catalogue:sha-3599bee` |
| live | `quay.io/tutors-sdk/tutors-live:18.1.0` | `quay.io/tutors-sdk/tutors-live:sha-3599bee` |
| time | `quay.io/tutors-sdk/tutors-time:18.1.0` | `quay.io/tutors-sdk/tutors-time:sha-3599bee` |
| **provenance** | **pulled+verified** | **pulled+verified** |
| reader image | `sha256:dc1a87f887f56ab77ecfb447f9c76d815d71277603123b1dd44d9588e7aa5dd8` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:db9d59d8914b7664ba14f9eae391d78fc5829f9d19dbcc877afa3324da93f66c` · rev `3599bee1bd55` · version `sha-3599bee` |
| catalogue image | `sha256:56d1a1f56e702537bf60a56c97da24e5ea9ef189f4a9193b31ef3dfed7bd6670` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:c9c516560ffa2f67d54092e7a2e9a2aa69ee4120034d2d675b1b85bcde2810ae` · rev `3599bee1bd55` · version `sha-3599bee` |
| live image | `sha256:f6413c95268256a849c7623187b12ad12c99129aa8ebfddf1d11f7b15234ac72` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:ef437f77e524e963315c487fc8f89b0fe1cbc251a08fbd987ae353bb0bc7bddc` · rev `3599bee1bd55` · version `sha-3599bee` |
| time image | `sha256:3090d51571fdb05c2c37fae800514a6fbd57c3ed7f07f095e3efeacdd161e8c5` · rev `30d16253b003` · version `18.1.0-rc.2` | `sha256:82b2ce6526fdf0d86af730943fa89aa8a73f1879a070814d989d2c4605331122` · rev `3599bee1bd55` · version `sha-3599bee` |

- every difference is claimed
- 6 claim(s) matched nothing and should be removed from the changelog
- A/A consulted: clean at 2026-12-23T09:10:37.546Z
- In-run A/A (a to a2, 1 run, dom, network, console, headers, axe, focus; 6 journey(s)): clean. Reported, never gates.

### Policy: what b must be (informing)

| app | image-hardening | build-provenance | vuln-ceiling |
|---|---|---|---|
| reader | 1 finding (1 on production too) | holds | 2 findings (2 on production too) |
| catalogue | 1 finding (1 on production too) | holds | 2 findings (2 on production too) |
| live | 1 finding (1 on production too) | holds | 2 findings (2 on production too) |
| time | 1 finding (1 on production too) | holds | 2 findings (2 on production too) |

### Informing (49; 49 unclaimed): reported, never gates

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
| `asset-graph` | `reader` | reader: the asset graph changed: 191 → 191 immutable requests (JS 160 → 160, CSS 31 → 31), 1.0 MB → 1.0 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `catalogue` | catalogue: the asset graph changed: 20 → 20 immutable requests (JS 16 → 16, CSS 4 → 4), 317 KB → 317 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live` | live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 328 KB → 328 KB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reader-auth` | reader-auth: the asset graph changed: 1319 → 1319 immutable requests (JS 1146 → 1146, CSS 173 → 173), 10.1 MB → 10.1 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `reference` | reference: the asset graph changed: 141 → 141 immutable requests (JS 119 → 119, CSS 22 → 22), 1.2 MB → 1.2 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `live-auth` | live-auth: the asset graph changed: 196 → 196 immutable requests (JS 166 → 166, CSS 30 → 30), 1.3 MB → 1.3 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `asset-graph` | `time-auth` | time-auth: the asset graph changed: 248 → 248 immutable requests (JS 214 → 214, CSS 34 → 34), 3.6 MB → 3.6 MB; 0 network and 0 headers difference(s) are this churn | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-student-hidden/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/body/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `live-auth:rule-0589-courses/url/PRIVATE_AUTH_GITHUB_ID` | live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0582-course/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0583-profile-menu/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (new on b) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0585-course-dark/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0586-turned-away/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0587-calendar-assessments/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0592-stroke-saved/url/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:course/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0588-lecturer-locked/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `secrets-in-response` | `reader-auth:rule-0584-talk-slide-2/body/PRIVATE_AUTH_GITHUB_ID` | reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/strict-transport-security` | catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `catalogue/content-security-policy` | catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `live/strict-transport-security` | live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `live/content-security-policy` | live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/strict-transport-security` | reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `reader/content-security-policy` | reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |
| `headers-policy` | `time/strict-transport-security` | time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too) | no date set | unclaimed |
| `headers-policy` | `time/content-security-policy` | time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too) | no date set | unclaimed |

### Claimed differences (26)

| artefact | scope | claimed by |
|---|---|---|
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
| `sbom` | `reader/tutors-reader` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped |
| `sbom` | `catalogue/tutors-catalogue` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped |
| `sbom` | `live/tutors-live` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped |
| `sbom` | `time/tutors-time` | CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped |

### Claim hygiene

11 claim(s) cover 26 failing hunk(s): 2.36 hunk(s) per claim, at most 19 under one claim (flagged above 10).

| artefact | scope | hunks | flag |
|---|---|---|---|
| `screenshot` | `{catalogue:home,live:home,reader-auth:course,reader-auth:rule-0582-course,reader-auth:rule-0582-lab-step,reader-auth:rule-0582-lab-step-2,reader-auth:rule-0582-lab-step-back,reader-auth:rule-0583-online-list,reader-auth:rule-0583-profile-menu,reader-auth:rule-0585-course-dark,reader-auth:rule-0588-lecturer-locked,reader-auth:rule-0588-student-hidden,reader-auth:rule-0588-student-locked-card,reader-auth:topic,reader:course,reader:lab-step,reader:lab-step-2,reader:topic,reference:lab}` | 19 | covers more than 10 hunks |

A claim states that a difference is intended. One that covers many hunks, or everything, has stopped saying which. Split it, or explain it in the reason.

### Image artefacts (from the images, not the running apps)

| app | artefact | a | b |
|---|---|---|---|
| reader | manifest | 9 layers, 360.5 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 360.5 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| reader | sbom | 144 distinct package(s) (cosign attestation (signature verified)) | 144 distinct package(s) (cosign attestation (signature verified)) |
| reader | vulns | 109 advisories, db built 2026-12-23T06:20:21Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 109 advisories, db built 2026-12-23T06:20:21Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| catalogue | manifest | 9 layers, 319.0 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.0 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| catalogue | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| catalogue | vulns | 109 advisories, db built 2026-12-23T06:20:21Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 109 advisories, db built 2026-12-23T06:20:21Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| live | manifest | 9 layers, 319.2 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 319.2 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| live | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| live | vulns | 109 advisories, db built 2026-12-23T06:20:21Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 109 advisories, db built 2026-12-23T06:20:21Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |
| time | manifest | 9 layers, 324.1 MB, USER 1001, ports 3000/tcp (docker image inspect) | 9 layers, 324.1 MB, USER 1001, ports 3000/tcp (docker image inspect) |
| time | sbom | 135 distinct package(s) (cosign attestation (signature verified)) | 135 distinct package(s) (cosign attestation (signature verified)) |
| time | vulns | 109 advisories, db built 2026-12-23T06:20:21Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) | 109 advisories, db built 2026-12-23T06:20:21Z schema v6.1.11, OpenVEX openvex.json (0 statement(s)): none set aside (grype 0.119.0) |

### Load (k6, 20 req/s for 30s)

| side | requests | failed | 5xx | p50 | p95 |
|---|---|---|---|---|---|
| a | 600 | 0 | 0 | 1.42 ms | 2.49 ms |
| b | 601 | 0 | 0 | 1.29 ms | 2.24 ms |

<details><summary>Informational (68)</summary>

- `console` reader:home: console message gone on b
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
- `vuln-ceiling` reader: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` reader: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` catalogue: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` catalogue: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` live: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` live: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `vuln-ceiling` time: CVE-2026-143945 (Critical) in node@26.15.0 has a fix: 26.15.1 (production too)
- `vuln-ceiling` time: GHSA-wp8c-jm64-5g84 (High) in parse5@8.0.1 has a fix: 8.1.1 (production too)
- `asset-graph` reader: the asset graph changed: 191 → 191 immutable requests (JS 160 → 160, CSS 31 → 31), 1.0 MB → 1.0 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` catalogue: the asset graph changed: 20 → 20 immutable requests (JS 16 → 16, CSS 4 → 4), 317 KB → 317 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` live: the asset graph changed: 24 → 24 immutable requests (JS 19 → 19, CSS 5 → 5), 328 KB → 328 KB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reader-auth: the asset graph changed: 1319 → 1319 immutable requests (JS 1146 → 1146, CSS 173 → 173), 10.1 MB → 10.1 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` reference: the asset graph changed: 141 → 141 immutable requests (JS 119 → 119, CSS 22 → 22), 1.2 MB → 1.2 MB; 0 network and 0 headers difference(s) are this churn
- `asset-graph` live-auth: the asset graph changed: 196 → 196 immutable requests (JS 166 → 166, CSS 30 → 30), 1.3 MB → 1.3 MB; 0 network and 0 headers difference(s) are this churn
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
- `secrets-in-response` reader-auth:course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-student-hidden: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` live-auth:rule-0589-courses: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0582-course: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0583-profile-menu: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (new on b)
- `secrets-in-response` reader-auth:rule-0585-course-dark: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0586-turned-away: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0587-calendar-assessments: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0592-stroke-saved: the a response URL holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:course: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0588-lecturer-locked: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `secrets-in-response` reader-auth:rule-0584-talk-slide-2: the a response body holds PRIVATE_AUTH_GITHUB_ID: the value of PRIVATE_AUTH_GITHUB_ID, which the stack sets as a server-only secret (production too)
- `headers-policy` catalogue: catalogue:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` catalogue: catalogue:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` live: live:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` live: live:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` reader: reader:home sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` reader: reader:home sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Strict-Transport-Security: Pins HTTPS for at least ~115 days. Browsers ignore it over plain HTTP, so sending it locally is harmless. (production too)
- `headers-policy` time: time-auth:rule-0590-medians sends no Content-Security-Policy: Limits where scripts, frames and styles may load from; the main defence if course markdown ever renders unsafe HTML. (production too)

</details>

<details><summary>Stale claims (6)</summary>

- `network` `GET /_app/immutable/chunks/\{\{hash\}\}.js` — PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b
- `sbom` `*/{login,node,passwd,source-map-js}` — PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped
- `axe` `reader-auth:{course,rule-0582-course,rule-0583-profile-menu,rule-0588-lecturer-locked,rule-0588-student-locked-card}` — PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b
- `dom` `{reader-auth:rule-0585-preferences-after-reload,reader:search,reader:search-results}` — PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #)
- `network` `POST /api/analytics` — PR #697 (fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)) made it, declared in the CHANGELOG line: network: POST /api/analytics requested #× on a, #× on b
- `persistence` `rule-0583-presence/record_page_view` — PR #697 (fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)) made it, declared in the CHANGELOG line: persistence: RPC record_page_view — # row(s) on a, # on b

</details>

<sub>harness 1.69.0 (194002b60968, contract 1.69.0) · 2026-12-23T09:38:15.787Z · clock 2026-09-16T09:05:00.000Z · 5 run(s) · masks fired: response-date×272, request-id×272, etag×272, metrics-process×599, metrics-timing-histograms×32, third-party-requests×7166, persistence-stub-requests×276, oauth-callback-state×110, media-range-status×41, hashed-assets×22136, footer-tutors-version×844, transport-length×272, transport-connection×272, transport-keepalive×272</sub>


</details>
