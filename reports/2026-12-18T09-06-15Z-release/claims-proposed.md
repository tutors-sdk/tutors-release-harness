Claims for the next release, proposed by the release harness from Main to RC: `sha-ed25a67` beside production `18.0.0` (2026-12-18 09:06 UTC).

The forecast: https://github.com/tutors-sdk/tutors-release-harness/actions/runs/50258537139

### Added (3)

- `network` `GET /_app/immutable/chunks/\{\{hash\}\}.js`: traced to the code of #654 (20 differences)
- `sbom` `*/{login,node,passwd,source-map-js}`: traced to the code of #652, #681 (13 differences)
- `dom` `{reader-auth:rule-0585-preferences-after-reload,reader:search,reader:search-results}`: declared by #654 (3 differences)

### Removed: production already ships them (0)

None.

### Needs a person (2)

No PR explains these, so they are not claimed here. Each needs a claim naming its Rule, or a fix:

- `axe: new axe violation on b` (4 differences, scope `reader-auth:rule-0588-{lecturer-locked,student-locked-card}`): appeared on a night more than 8 PRs could have made it
- `screenshot: #% of pixels differ in #×# at (#, #) (threshold #%)` (1 difference, scope `reader-auth:rule-0584-notebook-cell-2`): already in the oldest kept forecast (2026-12-13), and more than 8 PRs since the baseline could have made it
