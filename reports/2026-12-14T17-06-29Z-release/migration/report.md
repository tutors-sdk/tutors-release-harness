## ✅ Release harness — migration — PASS

| | a | b |
|---|---|---|
| reader | `migrations:v18.0.0` | `migrations:378ff0d7f9e36813f0f859a9d7475cef960b1cbe` |
| catalogue | `-` | `-` |
| live | `-` | `-` |
| time | `-` | `-` |

- the candidate's migrations respect expand/contract and roll back cleanly

### Informing (0): reported, never gates

18 of 29 engines are blocking; informing (reported, never gates): timing (no date set to block; load/errors still blocks), image-hardening (no date set to block), build-provenance (no date set to block), vuln-ceiling (no date set to block), timing-tolerance (no date set to block), asset-graph (no date set to block), replay (no date set to block), slo (no date set to block), realtime (no date set to block), secrets-in-response (no date set to block), headers-policy (no date set to block). An informing engine's findings never change the verdict, the Gate or the exit code; a claim can still cover one.

No informing results on this run.

### Migration rehearsal

- a: `v18.0.0` — 9 migration(s), 10 table(s)
- b: `378ff0d7f9e36813f0f859a9d7475cef960b1cbe` — 0 new migration(s): none

<details><summary>Informational (1)</summary>

- `migration` rollback restores version a's schema exactly

</details>

<sub>harness 1.67.2 (ce5e29b73455, contract 1.67.2) · 2026-12-14T16:38:44.693Z · clock 2026-09-16T09:05:00.000Z · 1 run(s) · masks fired: none</sub>
