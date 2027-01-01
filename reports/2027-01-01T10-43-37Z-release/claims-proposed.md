Claims for the next release, proposed by the release harness from Main to RC: `sha-0d4e5cb` beside production `18.1.0` (2027-01-01 10:43 UTC).

The forecast: https://github.com/tutors-sdk/tutors-release-harness/actions/runs/53124067760

### Added (6)

- `dom` `{reader-auth:rule-0585-preferences-after-reload,time-auth:rule-0590-calendar-byday,time-auth:rule-0590-calendar-byweek,time-auth:rule-0590-medians,time-auth:rule-0591-lab-bylab,time-auth:rule-0591-lab-bystep,time-auth:rule-0591-learning-records,time-auth:rule-0591-student}`: traced to the code of #721, #757 (8 differences)
- `sbom` `*/{entities,parse5}`: declared by #757 (8 differences)
- `focus` `time-auth:rule-{0590-calendar-byday,0590-calendar-byweek,0590-medians,0591-lab-bylab,0591-lab-bystep,0591-learning-records,0591-student}`: traced to the code of #721 (7 differences)
- `network` `GET /_app/immutable/chunks/\{\{hash\}\}.js`: declared by #721 (7 differences)
- `screenshot` `time-auth:rule-{0590-calendar-byday,0590-calendar-byweek,0590-medians,0591-lab-bylab,0591-lab-bystep,0591-learning-records,0591-student}`: traced to the code of #721 (7 differences)
- `console` `reference:note`: traced to the code of #792 (1 difference)

### Removed: production already ships them (0)

None.

### Needs a person (0)

None: every difference of the forecast is claimed or traced to the PR that made it.
