# cards

Written by `.github/workflows/catalogue-harvest.yml` (weekly). Do not edit.

- `catalogue-cards.json`: the courses catalogue.tutors.dev lists, as course, topic, item and lab step cards
  (`tutors-card-catalogue/1`, docs/course-harvest.md on the default branch). Tutors Studio reads it as its
  Tutors catalogue registry. Cards carry titles, summaries, icons, picture addresses and links only; a course
  that names no licence is link only.
- `content/<course id>.json`: each course's content (`tutors-card-content/1`): its writing as the source files a
  lecturer writes, and the paths of the pictures, PDFs and archives on its own host, which Studio downloads
  when a card is added to a course.
