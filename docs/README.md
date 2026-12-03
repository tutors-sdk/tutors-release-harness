# Documentation

**How to run a release:** [user-guide/10-running-a-release.md](user-guide/10-running-a-release.md), every step of the release SOP with its command, what you see and when it is done. **How to read what it produces:** [user-guide/03-reading-a-report.md](user-guide/03-reading-a-report.md), a real Main to RC report from top to bottom. The live example is on the [report pages](https://tutors-sdk.github.io/tutors-release-harness/).

Otherwise start with the [user guide](user-guide/README.md): what the harness is, a ten-minute quickstart, and a chapter for each of the people who use it.

| Document | What it covers |
| --- | --- |
| [user-guide/](user-guide/README.md) | The guide for the Captain, the Reviewer, Contributors, operators, CI integrators and harness developers: concepts, running locally, reading a report, writing claims, noise and the self-test, CI, reference, troubleshooting, extending, running a release, glossary |
| [lean.md](lean.md) | The Lean view behind release confidence: jidoka (the gate stops the line), visual management (the score), standard work (the SOP and one command), gemba (the reviewer's glance), kaizen (5 Whys and the register), and the guardrails that keep the number honest |
| [contract.md](contract.md) | The integration contract: what the monorepo may build against (report, noise status, release record, rules, claims file, CLI, workflows, versions). Its machine-readable half is in [contract/](contract/) |
| [images.md](images.md) | Where the A and B images come from: Quay, cosign verification, digests, the image cache, the from-source fallback, the image artefacts |
| [modes.md](modes.md) | The six modes and what each produces |
| [local.md](local.md) | Running the harness on your own machine: the parity matrix with the workflows, state, scheduling, Windows notes |
| [noise-burndown.md](noise-burndown.md) | The playbook for taking the A/A from noisy to clean: reading a noisy A/A, mask or fix, likely noise sources, overrides |
| [course-capture.md](course-capture.md) | `harness course capture`, `verify` and `serve`: a live, public Tutors course onto disk as the reader sees it, pinned by sha256, and served back for an A/B (since 1.29.0) |
| [course-harvest.md](course-harvest.md) | `harness course harvest`: the courses on catalogue.tutors.dev as course, topic, item and lab step cards, with each course's content (since 1.66.0) and `course source` (title, summary, icon or picture address, tutors.dev link) for Tutors Studio's card registry, published weekly on the `cards` branch; link only unless a course names a licence (since 1.64.0) |
| [validate-forecast.md](validate-forecast.md) | `harness validate deploy` and `forecast`: whether a course built from main's netlify.toml can deploy (JSR has what its build command names), and what main's `tutors validate` would tell lecturers about real courses beside the published one, by rule (since 1.63.0) |
| [bus.md](bus.md) | The bus collector (disabled until a bus exists) |
| [harness-now.md](harness-now.md) | The decision on `HARNESS_NOW` and time-derived stats |
| [monorepo/](monorepo/README.md) | What the monorepo needs to do, with reference copies of its two workflows |
| [releases/](releases/1.13.1.md) | Release notes of the harness, newest [1.13.1](releases/1.13.1.md) (Main to RC scored, the exemplar on the report pages); 1.8.0 to 1.13.0 built the Release Confidence companion |

Elsewhere: [kaizen/README.md](../kaizen/README.md) (the kaizen register: every 5 Whys and its countermeasure), [claims/README.md](../claims/README.md) (the claims format), [mutants/README.md](../mutants/README.md) (the planted regressions), [deploy/kind/README.md](../deploy/kind/README.md) (the kind substrate) and [TESTING.md](../TESTING.md) (how the harness is tested).
