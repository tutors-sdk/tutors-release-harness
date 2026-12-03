# Course harvest: the catalogue as cards (since 1.64.0)

`harness course harvest` turns the courses on [catalogue.tutors.dev](https://catalogue.tutors.dev) into **cards** that
Tutors Studio offers lecturers in its card registry, so a lecturer can put a link to a good course, topic, talk, lab or
lab step into their own course.

## Granularity (since 1.65.0)

A card comes at four sizes, each with its own tutors.dev page: a **course**, a **topic**, an **item** in a topic with a
page of its own (talk, lab, note, tutorial, notebook, quiz, whiteboard, panel talk, video) and a **lab step**. Items are
found under a topic's units and sides too; hidden ones, archives and web links that leave the course are left out.
Studio lets a lecturer choose the size they search at. The file is written on one line, since indenting the items and
steps would double it.

## What it reads

1. **The catalogue page, in Chromium.** The catalogue is client-rendered from its database table
   `tutors-connect-courses`. The harvest opens the page and keeps the rows the page itself reads (the response to its
   `tutors-connect-courses` request), so it lists what the page lists: courses with at least `--min-visits` visits
   (20, as `apps/catalogue/src/routes/+page.ts` does). If the page read no rows that way, the harvest takes the course
   cards the page drew, by their links. `--from rows.json` reads rows from a file instead.
2. **One file per course: `tutors.json`.** Found where the reader finds it (src/course/ref.ts, as `course capture`
   does). Nothing else of the course is fetched: no markdown, pictures, slides or archives.

Passed over, with the reason in `passed`: courses marked private, preview and branch deploys (`deploy-preview--…`), and
courses whose tutors.json can't be read or asks students to sign in.

## What it writes: `tutors-card-catalogue/1`

```jsonc
{
  "schema": "tutors-card-catalogue/1",
  "source": "https://catalogue.tutors.dev",
  "harvestedAt": "2026-12-03T06:23:00.000Z",
  "harness": { "version": "1.65.0" },
  "courses": [
    {
      "id": "web-dev-2",
      "title": "Web Development 2",
      "summary": "One line of plain text from the course's summary.",
      "img": "https://web-dev-2.netlify.app/course.png", // the picture's address on the course's host, or null
      "icon": null,                                     // { "type": "fluent:…", "color": "…" } when the course uses one
      "link": "https://tutors.dev/course/web-dev-2",
      "credits": "…",
      "visits": 900,
      "lastVisit": "2026-12-01T10:00:00Z",
      "licence": null,                                  // an SPDX identifier from the course's properties, or null
      "reuse": "link",                                  // "link" with no licence, "licensed" with one
      "topics": [
        {
          "id": "topic-01", "path": "unit-1/topic-01", "title": "…", "summary": "…", "img": "…", "icon": null,
          "link": "https://tutors.dev/topic/web-dev-2/unit-1/topic-01",
          "items": [                                    // since 1.65.0: what the topic holds with a page of its own
            {
              "id": "book-lab", "type": "lab", "path": "unit-1/topic-01/book-lab", "title": "…", "summary": "…",
              "img": null, "icon": null, "link": "https://tutors.dev/lab/web-dev-2/unit-1/topic-01/book-lab",
              "steps": [ { "id": "01", "title": "…", "link": "https://tutors.dev/lab/web-dev-2/unit-1/topic-01/book-lab/01" } ]
            }
          ]
        }
      ]
    }
  ],
  "passed": [ { "id": "…", "reason": "private" } ]
}
```

## Content (since 1.66.0)

Leigh (3 Dec 2026): "I want the content locally so it gets integrated into the new course". `--content <folder>`
writes, for each course, `<folder>/<id>.json` (`tutors-card-content/1`):

```jsonc
{
  "schema": "tutors-card-content/1",
  "id": "web-dev-2",
  "origin": "https://web-dev-2.netlify.app",
  "files": { "unit-1/topic-01/topic.md": "# Node\n\n…", "unit-1/topic-01/book-lab/01.Setup.md": "…" },
  "assets": ["unit-1/topic-01/book-lab/img/a.png", "unit-1/topic-01/talk-1/node.pdf"]
}
```

`files` is the course's writing as the files a lecturer writes (src/course/source.ts): the generator read each
learning object's key markdown into tutors.json (`contentMd`, `frontMatter`), a lab's steps from its chapter files, a
web link from `weburl`, a video from `videoid`; `source.ts` writes them back under each learning object's folder (its
`id`). `assets` are the files the course serves from its own host, at the paths they had in its folder. Studio carries
the writing and downloads a card's assets from `origin` when the card is added, so the course gets its own copy of
everything. The catalogue's 350 courses hold about 30 GB of such files (Dec 2026: PDFs 17.6 GB, pictures 7.9 GB,
archives 2.5 GB), too much to carry whole.

`harness course source --dir <captured course> [--out <folder>]` does the same for a course captured with
`course capture`: the result is a folder Studio or the generator reads as the course.

## Licences

A Tutors course names no licence in tutors.json, and most course repositories have none, so almost every card is
`reuse: "link"`: Studio may show the card and put a **link** to the course or topic into a lecturer's course, and copies
nothing of it (the picture stays on the course's own host). A course whose `properties.yaml` names an SPDX licence
(`licence:` or `license:`) is `reuse: "licensed"`, and Studio applies that licence's terms (ADR 0080 in tutors-studio).

## Where it runs

`.github/workflows/catalogue-harvest.yml`: weekly (Monday 06:23 UTC), on demand (`limit` input), and on pull requests
that change the harvest (25 busiest courses). A run on main replaces `catalogue-cards.json` on this repository's `cards`
branch, which Studio reads at
`https://raw.githubusercontent.com/tutors-sdk/tutors-release-harness/cards/catalogue-cards.json`. Every run keeps the
file as the artifact `catalogue-cards`.

```sh
pnpm harness course harvest                                  # the live catalogue, into HARNESS_HOME/cards/
pnpm harness course harvest --from rows.json --out cards.json
```

Exit 0 with at least one card, 1 when the catalogue gave none, 2 usage.
