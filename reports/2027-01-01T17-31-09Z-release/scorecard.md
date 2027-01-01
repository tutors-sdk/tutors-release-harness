## Scorecard — 40/100 (D)

Verdict FAIL · release · 2027-01-01T17:31:09.743Z. Informational: the score never changes the verdict.

| points | why |
|---|---|
| −60 | 24 diff(s) no claim covers |

**Normalness:** normal (0 A/A diff(s), nightly of 2027-01-01T10:12:29.791Z)

### EARS Rules, diffs and PRs

| Rule | status | diffs | artefacts | PRs |
|---|---|---|---|---|
| no Rule | unclaimed | 24 | screenshot, sbom | — |
| CHANGELOG: fix(reader): [security] serve the whiteboard's scripts from the reader (#836) | changelog | 13 | network | — |
| PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) and PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made them, traced by the code: dom: semantic DOM differs (+# −# lines at line #) | changelog | 8 | dom | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721), [#757](https://github.com/tutors-sdk/tutors-mono-repo/pull/757) |
| PR #757 (build(deps): SvelteKit 3.1.1 to 3.5.3 (none) (sbom)) made it, declared in the CHANGELOG line: sbom: package bumped | changelog | 8 | sbom | [#757](https://github.com/tutors-sdk/tutors-mono-repo/pull/757) |
| PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: screenshot: #% of pixels differ in #×# at (#, #) (threshold #%) | changelog | 7 | screenshot | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) |
| PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, declared in the CHANGELOG line: network: GET {{asset}} requested #× on a, #× on b | changelog | 7 | network | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) |
| PR #721 (refactor: retire the Moodle sync, Time's Assignments report and the Moodle and Common Cartridge imports (dom, network, persistence, logs)) made it, traced by the code: focus: keyboard order changed (# stops on a, # on b) | changelog | 7 | focus | [#721](https://github.com/tutors-sdk/tutors-mono-repo/pull/721) |

### Test by hand

- `/course/harness-rules` (screenshot, dom; 5 diff(s)): moved and no claim covers it
- `/course/harness-fixture` (screenshot; 4 diff(s)): moved and no claim covers it
- `/` (screenshot; 2 diff(s)): moved and no claim covers it
- `/course/localhost:8080` (screenshot; 1 diff(s)): moved and no claim covers it
- `/lab/harness-fixture/unit-1/topic-01/book-lab-01` (screenshot; 1 diff(s)): moved and no claim covers it
