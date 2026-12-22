## Scorecard — 91/100 (A)

Verdict PASS · release · 2026-12-22T10:06:45.990Z. Informational: the score never changes the verdict.

| points | why |
|---|---|
| −9 | 3 claim(s) covering many diffs at once |

**Normalness:** normal (0 A/A diff(s), nightly of 2026-12-22T09:20:58.364Z)

### EARS Rules, diffs and PRs

| Rule | status | diffs | artefacts | PRs |
|---|---|---|---|---|
| 0830 While a student has not chosen a code style, the reader shall use the code style Match light/dark. | covered | 2 | screenshot | [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) |
| 0863 The reader shall draw the course calendar's Show filter with one arrow. | covered | 1 | screenshot | [#686](https://github.com/tutors-sdk/tutors-mono-repo/pull/686) |
| PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, traced by the code: network: GET {{asset}} requested #× on a, #× on b | changelog | 20 | network | [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) |
| CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0; the footer's version strip at (392, 747) on these pages | changelog | 19 | screenshot | — |
| PR #646 (Make /create the starter wizard: topics, a server-built zip, and a V023 warning for a missing PDF) made it, traced by the code: axe: new axe violation on b | changelog | 14 | axe | [#646](https://github.com/tutors-sdk/tutors-mono-repo/pull/646) |
| PR #652 (build(deps): bump Node to 26.14.0 and patch cross-spawn, ws and minimatch advisories (sbom, image-manifest)) and PR #681 (chore(repo): group the code by area under src/, the rung 10 layout (image-manifest)) made them, traced by the code: sbom: package bumped | changelog | 13 | sbom | [#652](https://github.com/tutors-sdk/tutors-mono-repo/pull/652), [#681](https://github.com/tutors-sdk/tutors-mono-repo/pull/681) |
| CHANGELOG v18.1.0 release cut: the five apps move from 18.0.0 to 18.1.0, so each image's own package is bumped | changelog | 4 | sbom | — |
| PR #654 (feat(reader): richer code blocks - line numbers, marked lines, titles, light/dark code style (dom, sbom)) made it, declared in the CHANGELOG line: dom: semantic DOM differs (+# −# lines at line #) | changelog | 3 | dom | [#654](https://github.com/tutors-sdk/tutors-mono-repo/pull/654) |
| PR #697 (fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)) made it, declared in the CHANGELOG line: network: POST /api/analytics requested #× on a, #× on b | changelog | 1 | network | [#697](https://github.com/tutors-sdk/tutors-mono-repo/pull/697) |
| PR #697 (fix(connect): keep presence sharing off until the student's setting has loaded (network, persistence)) made it, declared in the CHANGELOG line: persistence: RPC record_page_view — # row(s) on a, # on b | changelog | 1 | persistence | [#697](https://github.com/tutors-sdk/tutors-mono-repo/pull/697) |

### Test by hand

- `/course/harness-rules` (dom, screenshot, axe; 11 diff(s); Rule 0830): intended change a person must see (dom)
- `/course/harness-fixture` (screenshot, axe; 7 diff(s)): intended change a person must see (screenshot)
- `/` (screenshot; 2 diff(s)): intended change a person must see (screenshot)
- `/course/localhost:8080` (screenshot; 1 diff(s)): intended change a person must see (screenshot)
- `/lab/harness-fixture/unit-1/topic-01/book-lab-01` (screenshot; 1 diff(s)): intended change a person must see (screenshot)
