## ✅ Release harness — migration — PASS

| | a | b |
|---|---|---|
| reader | `migrations:v18.0.0` | `migrations:81901846176ff0fa213bf8e124c665088309b50e` |
| catalogue | `-` | `-` |
| live | `-` | `-` |
| time | `-` | `-` |

- the candidate's migrations respect expand/contract and roll back cleanly

### Informing (0): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

No informing results on this run.

### Claimed differences (14)

| artefact | scope | claimed by |
|---|---|---|
| `migration` | `calendar:anon_insert` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `calendar:anon_select` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `calendar:anon_update` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `learning_records:anon_insert` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `learning_records:anon_select` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `learning_records:anon_update` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `tutors-connect-courses:anon_delete` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `tutors-connect-courses:anon_insert` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `tutors-connect-courses:anon_update` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `tutors-connect-latest:anon_insert` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `tutors-connect-latest:anon_update` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `tutors-connect-users:anon_insert` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `tutors-connect-users:anon_select` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |
| `migration` | `tutors-connect-users:anon_update` | CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321) |

### Claim hygiene

8 claim(s) cover 14 failing hunk(s): 1.75 hunk(s) per claim, at most 3 under one claim (flagged above 10).

### Migration rehearsal

- a: `v18.0.0` — 9 migration(s), 10 table(s)
- b: `81901846176ff0fa213bf8e124c665088309b50e` — 2 new migration(s): `20261216000000_revoke_anon_student_data.sql`, `20261216000100_revoke_anon_live_budget_claim.sql`

<details><summary>Informational (1)</summary>

- `migration` rollback restores version a's schema exactly

</details>

<sub>harness 1.68.2 (da3d943f34ad, contract 1.68.2) · 2026-12-19T09:42:35.542Z · clock 2026-09-16T09:05:00.000Z · 1 run(s) · masks fired: none</sub>
