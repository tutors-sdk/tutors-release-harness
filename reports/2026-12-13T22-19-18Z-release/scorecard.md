## Scorecard — 91/100 (A)

Verdict PASS · release · 2026-12-13T22:19:18.724Z. Informational: the score never changes the verdict.

| points | why |
|---|---|
| −9 | 5 claim(s) covering many diffs at once |

**Normalness:** normal (0 A/A diff(s), nightly of 2026-12-13T16:27:04.835Z)

### EARS Rules, diffs and PRs

| Rule | status | diffs | artefacts | PRs |
|---|---|---|---|---|
| CHANGELOG v18.0.0, #616: Node 26.13.1 and the Debian security updates of its rebuilt base image (sbom declared by #616) | changelog | 76 | sbom | — |
| CHANGELOG v18.0.0, #593: Tutors Validator, a separate app, linked from every app's header ("Validator"), with the reference manual link made absolute (dom declared by #593) | changelog | 49 | dom | — |
| CHANGELOG v18.0.0, #605: the reader built as static files loads its data differently: /actor is requested and the __data.json reloads are no longer made (traced to #605 by its code) | changelog | 44 | network | — |
| CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code); also the release cut (0d83a7c): APP_VERSION 18.0.0 compiled into the reader and live bundles fetches one more shared chunk on 19 pages | changelog | 20 | network | — |
| CHANGELOG v18.0.0 release cut (3c6c9df/0d83a7c): the five apps move from 17.1.0 to 18.0.0; one 458x13 strip at (379, 747) on reader pages | changelog | 18 | screenshot | — |
| CHANGELOG v18.0.0, #589 and #609: the course-rules stack and the one tutors program move which route chunks a page loads (traced by their code) | changelog | 12 | network | — |
| CHANGELOG v18.0.0, #593: the Validator link in the header moves pixels on these pages (traced to #593 by its code) | changelog | 9 | screenshot | — |
| CHANGELOG v18.0.0, #593: the Validator link adds a stop to the header keyboard order (traced to #593 by its code) | changelog | 7 | focus | — |
| CHANGELOG v18.0.0, #616: Node moves to 26.13.1 and every image is rebuilt on that base (image-manifest declared by #616) | changelog | 4 | image-manifest | — |
| CHANGELOG v18.0.0, #643: dompurify 3.5.1 for CVE-2026-144292 (sbom declared by #643) | changelog | 4 | sbom | — |
| CHANGELOG v18.0.0 release cut (3c6c9df): the four apps move from 17.1.0 to 18.0.0 | changelog | 4 | sbom | — |
| CHANGELOG v18.0.0, #605: half the reader requests under the same traffic, as the __data.json reloads are gone (traced to #605 by its code) | changelog | 2 | metrics | — |
| CHANGELOG v18.0.0, #605: half the info-level request lines under the same traffic, as the __data.json reloads are gone (traced to #605 by its code) | changelog | 1 | logs | — |

### Test by hand

- `/` (dom, screenshot, focus; 28 diff(s)): intended change a person must see (dom)
- `/course/harness-rules` (dom, screenshot; 12 diff(s)): intended change a person must see (dom)
- `/course/harness-fixture` (dom, screenshot; 7 diff(s)): intended change a person must see (dom)
- `/course/localhost:8080` (dom, screenshot; 2 diff(s)): intended change a person must see (dom)
- `/lab/harness-fixture/unit-1/topic-01/book-lab-01` (dom, screenshot; 2 diff(s)): intended change a person must see (dom)
