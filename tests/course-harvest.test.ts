/**
 * `harness course harvest` (since 1.64.0, docs/course-harvest.md): the catalogue's courses as cards for Tutors Studio.
 * The catalogue and the course hosts are fakes here; the workflow (catalogue-harvest.yml) reads the real ones.
 */
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import type { FetchLike } from "../src/course/capture.ts";
import { courseCommand, CourseUsageError } from "../src/course/command.ts";
import { CARDS_SCHEMA, harvestCatalogue, hosted, iconOf, licenceOf, plain, type CardCatalogue, type CatalogueRow } from "../src/course/harvest.ts";

const tmp = () => mkdtempSync(join(tmpdir(), "harness-harvest-"));

const WEB = {
  route: "/",
  type: "course",
  id: "web-dev-2",
  title: " Web Development 2",
  summary: "Build **full stack** apps with [Hapi](https://hapi.dev) and ![x](img/x.png) MongoDB.",
  img: "https://{{COURSEURL}}/course.png",
  properties: { credits: "SETU", licence: "CC-BY-4.0" },
  los: [
    {
      type: "unit",
      route: "/topic/{{COURSEURL}}/",
      los: [
        { type: "topic", id: "topic-01", route: "/topic/{{COURSEURL}}/unit-1/topic-01", title: " Node", summary: "Node and npm.", img: "https://{{COURSEURL}}/unit-1/topic-01/topic.png", frontMatter: {} },
        { type: "topic", id: "topic-02", route: "/topic/{{COURSEURL}}/unit-1/topic-02", title: "Hidden", hide: true }
      ]
    },
    { type: "topic", id: "topic-03", route: "/topic/{{COURSEURL}}/topic-03", title: "Hapi", summary: "", frontMatter: { icon: { type: "fluent:server-24", color: "336699" } } },
    { type: "web", id: "web", route: "https://github.com/x" }
  ]
};
const MOBILE = { type: "course", id: "mobile", title: "Mobile", summary: "Android.", properties: { icon: { type: "fluent:phone-24" } }, los: [] };

const ROWS: CatalogueRow[] = [
  { course_id: "mobile", visit_count: 50, visited_at: "2026-11-30T10:00:00Z", course_record: { title: "Mobile", credits: "WIT" } },
  { course_id: "web-dev-2", visit_count: 900, visited_at: "2026-12-01T10:00:00Z", course_record: { title: "Web Development 2" } },
  { course_id: "quiet", visit_count: 3, course_record: { title: "Hardly visited" } },
  { course_id: "secret", visit_count: 400, course_record: { title: "Secret", private: true } },
  { course_id: "deploy-preview--12", visit_count: 100, course_record: {} },
  { course_id: "gone", visit_count: 80, course_record: { title: "Gone" } },
  { course_id: "web-dev-2", visit_count: 900, course_record: {} }
];

const fakeFetch: FetchLike = async (url) => {
  const body = { "https://web-dev-2.netlify.app/tutors.json": WEB, "https://mobile.netlify.app/tutors.json": MOBILE }[url];
  return body ? new Response(JSON.stringify(body)) : new Response("not here", { status: 404 });
};

const harvest = () =>
  harvestCatalogue({ read: async () => ROWS, harnessVersion: "1.64.0", fetch: fakeFetch, now: () => new Date("2026-12-03T12:00:00Z") });

describe("harvestCatalogue: the catalogue's courses as cards", () => {
  it("lists the catalogue's courses, busiest first, once each, each read from its tutors.json", async () => {
    const cards = await harvest();
    expect(cards.schema).toBe(CARDS_SCHEMA);
    expect(cards.harvestedAt).toBe("2026-12-03T12:00:00.000Z");
    expect(cards.courses.map((c) => c.id)).toEqual(["web-dev-2", "mobile"]);
  });

  it("passes over private courses, previews and courses it cannot read, and says why; courses under the floor are not listed at all", async () => {
    const { passed } = await harvest();
    expect(passed).toEqual([
      { id: "deploy-preview--12", reason: "a preview or branch deploy, not a course" },
      { id: "gone", reason: "HTTP 404 for tutors.json" },
      { id: "secret", reason: "private" }
    ]);
  });

  it("a course card: plain title and summary, its picture on its own host, credits, link, and its licence", async () => {
    const web = (await harvest()).courses[0]!;
    expect(web).toMatchObject({
      title: "Web Development 2",
      summary: "Build full stack apps with Hapi and MongoDB.",
      img: "https://web-dev-2.netlify.app/course.png",
      icon: null,
      link: "https://tutors.dev/course/web-dev-2",
      credits: "SETU",
      visits: 900,
      licence: "CC-BY-4.0",
      reuse: "licensed"
    });
  });

  it("a course with no licence is link only, and an icon wins over a picture as in the reader", async () => {
    const mobile = (await harvest()).courses[1]!;
    expect(mobile).toMatchObject({ licence: null, reuse: "link", icon: { type: "fluent:phone-24" }, img: null, credits: "WIT" });
  });

  it("topic cards: every shown topic under units too, with their tutors.dev links", async () => {
    const topics = (await harvest()).courses[0]!.topics;
    expect(topics).toEqual([
      { id: "topic-01", path: "unit-1/topic-01", title: "Node", summary: "Node and npm.", img: "https://web-dev-2.netlify.app/unit-1/topic-01/topic.png", icon: null, link: "https://tutors.dev/topic/web-dev-2/unit-1/topic-01" },
      { id: "topic-03", path: "topic-03", title: "Hapi", summary: "", img: null, icon: { type: "fluent:server-24", color: "336699" }, link: "https://tutors.dev/topic/web-dev-2/topic-03" }
    ]);
  });

  it("a course that asks for a sign-in is passed over", async () => {
    const signIn: FetchLike = async () => new Response(JSON.stringify({ ...MOBILE, authLevel: 1 }));
    const cards = await harvestCatalogue({ read: async () => [ROWS[0]!], harnessVersion: "x", fetch: signIn });
    expect(cards.courses).toEqual([]);
    expect(cards.passed).toEqual([{ id: "mobile", reason: "the course asks students to sign in" }]);
  });

  it("--limit keeps the busiest courses", async () => {
    const cards = await harvestCatalogue({ read: async () => ROWS, harnessVersion: "x", fetch: fakeFetch, limit: 1 });
    expect(cards.courses.map((c) => c.id)).toEqual(["web-dev-2"]);
  });
});

describe("the card's pieces", () => {
  it("plain: markdown to one line, cut with an ellipsis", () => {
    expect(plain("# A *b*\n\n<p>c</p>")).toBe("A b c");
    expect(plain("x".repeat(300), 10)).toBe(`${"x".repeat(9)}…`);
    expect(plain(undefined)).toBe("");
  });
  it("iconOf, hosted, licenceOf", () => {
    expect(iconOf({ type: "a:b", color: "" })).toEqual({ type: "a:b" });
    expect(iconOf({ color: "fff" })).toBeNull();
    expect(hosted("https://{{COURSEURL}}/a.png", "https://c.netlify.app")).toBe("https://c.netlify.app/a.png");
    expect(hosted("http://insecure/a.png", "https://c")).toBeNull();
    expect(hosted("", "https://c")).toBeNull();
    expect(licenceOf({ license: "MIT OR Apache-2.0" })).toBe("MIT OR Apache-2.0");
    expect(licenceOf({ licence: "all rights reserved, ask me" })).toBeNull();
    expect(licenceOf(undefined)).toBeNull();
  });
});

describe("harness course harvest", () => {
  it("--from reads rows from a file and writes the card catalogue to --out", async () => {
    const dir = tmp();
    writeFileSync(join(dir, "rows.json"), JSON.stringify({ rows: ROWS }));
    const lines: string[] = [];
    const code = await courseCommand("harvest", { from: join(dir, "rows.json"), out: join(dir, "cards.json") }, { harnessVersion: "1.64.0", fetch: fakeFetch, log: (l) => lines.push(l) });
    expect(code).toBe(0);
    const cards = JSON.parse(readFileSync(join(dir, "cards.json"), "utf8")) as CardCatalogue;
    expect(cards.courses).toHaveLength(2);
    expect(lines.at(-1)).toMatch(/2 course cards and 2 topic cards .* 1 courses name a licence, the rest are link only; 3 passed over/);
  });

  it("exit 1 when the catalogue gives no cards; 2 for a --from that is not rows", async () => {
    const dir = tmp();
    expect(await courseCommand("harvest", { out: join(dir, "c.json") }, { harnessVersion: "x", catalogue: async () => [], log: () => {} })).toBe(1);
    writeFileSync(join(dir, "bad.json"), "{}");
    await expect(courseCommand("harvest", { from: join(dir, "bad.json") }, { harnessVersion: "x", log: () => {} })).rejects.toThrow(CourseUsageError);
  });
});
