## Scorecard — 25/100 (D)

Verdict FAIL · release · 2026-12-13T18:58:29.070Z. Informational: the score never changes the verdict.

| points | why |
|---|---|
| −60 | 36 diff(s) no claim covers |
| −15 | 11 claim(s) that matched nothing: the changelog promises what the release does not show |

**Normalness:** normal (0 A/A diff(s), nightly of 2026-12-13T16:27:04.835Z)

### EARS Rules, diffs and PRs

| Rule | status | diffs | artefacts | PRs |
|---|---|---|---|---|
| no Rule | unclaimed | 36 | screenshot, network, sbom | — |
| CHANGELOG Unreleased (Time): the dashboard loads time data from the reader | stale | 0 | network | — |
| CHANGELOG Unreleased (Time): the reader logs each time data read with the course and the viewer's role (logs) (PR #320) | stale | 0 | logs | [#320](https://github.com/tutors-sdk/tutors-mono-repo/pull/320) |
| 0068 While a student is signed in, the reader shall save the student's edits to a whiteboard learning object in a room that only that student's session can read or overwrite. | stale | 0 | network | — |
| 0072 The reader shall store a signed-in student's learning records, calendar, sentiment, online status and shared presence under the GitHub login of the session, whatever student id the request names. | stale | 0 | network | — |
| 0330 When a student opens a learning object, the reader shall send the learning event to the reader's server without publishing it over Realtime from the browser. | stale | 0 | network | — |
| 0331 When the reader's server receives a learning event, the reader shall publish it only to the activity feeds a live dashboard has watched in the last 90 seconds. | stale | 0 | persistence | — |
| 0334 While it shows a course or the platform feed, the live dashboard shall report itself as a watcher of that feed every 60 seconds. | stale | 0 | persistence | — |
| 0667 Tutors shall build its images on a Node base image pinned by digest, moved only by a Dependabot pull request. | stale | 0 | image-manifest | [#541](https://github.com/tutors-sdk/tutors-mono-repo/pull/541) |

### Test by hand

- `/course/harness-rules` (screenshot, network; 10 diff(s)): moved and no claim covers it
- `/course/harness-fixture` (screenshot, network; 6 diff(s)): moved and no claim covers it
- `/` (screenshot, network; 4 diff(s)): moved and no claim covers it
- `/course/localhost:8080` (screenshot; 1 diff(s)): moved and no claim covers it
- `/lab/harness-fixture/unit-1/topic-01/book-lab-01` (screenshot; 1 diff(s)): moved and no claim covers it
