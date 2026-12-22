## ✅ Release harness — migration — PASS

| | a | b |
|---|---|---|
| reader | `migrations:v18.1.0` | `migrations:3599bee1bd55db244d79a278ecff239b874afb89` |
| catalogue | `-` | `-` |
| live | `-` | `-` |
| time | `-` | `-` |

- the candidate's migrations respect expand/contract and roll back cleanly
- 8 claim(s) matched nothing and should be removed from the changelog

### Informing (0): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

No informing results on this run.

### Claim hygiene

8 claim(s) cover 0 failing hunk(s): 0 hunk(s) per claim, at most 0 under one claim (flagged above 10).

### Migration rehearsal

- a: `v18.1.0` — 11 migration(s), 10 table(s)
- b: `3599bee1bd55db244d79a278ecff239b874afb89` — 0 new migration(s): none

<details><summary>Informational (1)</summary>

- `migration` rollback restores version a's schema exactly

</details>

<details><summary>Stale claims (8)</summary>

- `migration` `tutors-connect-users:anon_*` — CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321)
- `migration` `learning_records:anon_*` — CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321)
- `migration` `calendar:anon_*` — CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321)
- `migration` `tutors-connect-latest:anon_insert` — CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321)
- `migration` `tutors-connect-latest:anon_update` — CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321)
- `migration` `tutors-connect-courses:anon_insert` — CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321)
- `migration` `tutors-connect-courses:anon_update` — CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321)
- `migration` `tutors-connect-courses:anon_delete` — CHANGELOG Unreleased: the anon access to student data, assignment rows, content-lock writes and the student-counter functions is revoked (migration); contracts for v18.0.0, whose code no longer uses it (#321)

</details>

<sub>harness 1.68.2 (da3d943f34ad, contract 1.68.2) · 2026-12-22T09:23:26.287Z · clock 2026-09-16T09:05:00.000Z · 1 run(s) · masks fired: none</sub>
