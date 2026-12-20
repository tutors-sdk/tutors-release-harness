Claims for the next release, proposed by the release harness from Main to RC: `sha-1a72ad5` beside production `18.0.0` (2026-12-20 17:52 UTC).

The forecast: https://github.com/tutors-sdk/tutors-release-harness/actions/runs/50656224356

### Added (6)

- `network` `GET /_app/immutable/chunks/\{\{hash\}\}.js`: traced to the code of #654 (20 differences)
- `sbom` `*/{login,node,passwd,source-map-js}`: traced to the code of #652, #681 (13 differences)
- `axe` `reader-auth:{course,rule-0582-course,rule-0583-profile-menu,rule-0588-lecturer-locked,rule-0588-student-locked-card}`: traced to the code of #646 (7 differences)
- `dom` `{reader-auth:rule-0585-preferences-after-reload,reader:search,reader:search-results}`: declared by #654 (3 differences)
- `network` `POST /api/analytics`: declared by #697 (1 difference)
- `persistence` `rule-0583-presence/record_page_view`: declared by #697 (1 difference)

### Removed: production already ships them (0)

None.

### Needs a person (1)

No PR explains these, so they are not claimed here. Each needs a claim naming its Rule, or a fix:

- `screenshot: #% of pixels differ in #×# at (#, #) (threshold #%)` (1 difference, scope `reader-auth:rule-0584-notebook-cell-2`): already in the oldest kept forecast (2026-12-13), and more than 8 PRs since the baseline could have made it
