/** `harness course source` (since 1.66.0): a captured course's writing back as the files a lecturer writes. */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { courseCommand, CourseUsageError } from "../src/course/command.ts";
import { markdownFile, sourceFiles } from "../src/course/source.ts";

const TREE = {
  type: "course",
  id: "web-dev-2",
  title: "Web Development 2",
  contentMd: "# Web Development 2\n\nBuild apps.\n",
  frontMatter: {},
  properties: { credits: "SETU", icon: { type: "fluent:globe-24" } },
  los: [
    {
      type: "unit",
      id: "unit-1",
      title: "Unit 1",
      contentMd: "",
      los: [
        {
          type: "topic",
          id: "topic-01",
          title: "Node",
          contentMd: "# Node\n\nNode and npm.",
          frontMatter: { icon: { type: "fluent:server-24", color: "336699" } },
          los: [
            { type: "talk", id: "talk-1", title: "Why Node", contentMd: "# Why Node\n\nEvents.", pdf: "https://{{COURSEURL}}/unit-1/topic-01/talk-1/node.pdf" },
            { type: "talk", id: "talk-2", title: "Slides", contentMd: "# Slides\n\n---\n\n## Two", frontMatter: { marp: true } },
            {
              type: "lab",
              id: "book-lab",
              title: "Lab 1",
              los: [
                { type: "step", id: "Setup", shortTitle: "Setup", contentMd: "# Setup\n\n![](img/a.png)" },
                { type: "step", id: "Hello", shortTitle: "Hello", contentMd: "# Hello\n" }
              ]
            },
            { type: "web", id: "web-1", title: "Node site", summary: "The docs.", contentMd: "", route: "https://nodejs.org" },
            { type: "panelvideo", id: "pv", title: "Demo", contentMd: "# Demo", videoids: { videoid: "x", videoIds: [{ service: "youtube", id: "abc" }, { service: "heanet", id: "h1" }] } },
            { type: "note", id: "../escape", title: "Bad", contentMd: "no" }
          ]
        }
      ]
    }
  ]
};

describe("sourceFiles: a course's writing as source files", () => {
  const files = Object.fromEntries(sourceFiles(TREE).map((f) => [f.path, f.content]));

  it("writes course.md, properties.yaml and each learning object's key file in its own folder", () => {
    expect(Object.keys(files).sort()).toEqual(
      [
        "course.md",
        "properties.yaml",
        "unit-1/unit.md",
        "unit-1/topic-01/topic.md",
        "unit-1/topic-01/talk-1/talk.md",
        "unit-1/topic-01/talk-2/talk.marp",
        "unit-1/topic-01/book-lab/01.Setup.md",
        "unit-1/topic-01/book-lab/02.Hello.md",
        "unit-1/topic-01/web-1/web.md",
        "unit-1/topic-01/web-1/weburl",
        "unit-1/topic-01/pv/panelvideo.md",
        "unit-1/topic-01/pv/videoid"
      ].sort()
    );
  });

  it("puts front matter back above the body, and a learning object with no writing gets its title and summary", () => {
    expect(files["unit-1/topic-01/topic.md"]).toBe("---\nicon:\n  type: fluent:server-24\n  color: \"336699\"\n---\n\n# Node\n\nNode and npm.\n");
    expect(files["unit-1/topic-01/talk-2/talk.marp"]).toBe("---\nmarp: true\n---\n\n# Slides\n\n---\n\n## Two\n");
    expect(files["unit-1/topic-01/web-1/web.md"]).toBe("# Node site\n\nThe docs.\n");
    expect(files["unit-1/unit.md"]).toBe("# Unit 1\n");
    expect(files["unit-1/topic-01/book-lab/01.Setup.md"]).toBe("# Setup\n\n![](img/a.png)\n");
  });

  it("writes a web link's address, a video's ids, and the course's properties", () => {
    expect(files["unit-1/topic-01/web-1/weburl"]).toBe("https://nodejs.org\n");
    expect(files["unit-1/topic-01/pv/videoid"]).toBe("abc\nheanet=h1\n");
    expect(files["properties.yaml"]).toContain("credits: SETU");
  });

  it("markdownFile: no front matter block when there is none", () => {
    expect(markdownFile({}, "# A\n\n\n")).toBe("# A\n");
    expect(markdownFile(undefined, undefined)).toBe("\n");
  });
});

describe("harness course source", () => {
  it("--dir --out copies the captured files, leaves tutors.json behind and writes the writing back", async () => {
    const dir = mkdtempSync(join(tmpdir(), "harness-source-"));
    const cap = join(dir, "cap");
    mkdirSync(join(cap, "unit-1/topic-01/book-lab/img"), { recursive: true });
    writeFileSync(join(cap, "tutors.json"), JSON.stringify(TREE));
    writeFileSync(join(cap, "course-capture.json"), "{}");
    writeFileSync(join(cap, "unit-1/topic-01/book-lab/img/a.png"), "png");
    const lines: string[] = [];
    expect(await courseCommand("source", { dir: cap, out: join(dir, "src") }, { harnessVersion: "x", log: (l) => lines.push(l) })).toBe(0);
    expect(readFileSync(join(dir, "src/unit-1/topic-01/book-lab/img/a.png"), "utf8")).toBe("png");
    expect(readFileSync(join(dir, "src/unit-1/topic-01/book-lab/01.Setup.md"), "utf8")).toBe("# Setup\n\n![](img/a.png)\n");
    expect(existsSync(join(dir, "src/tutors.json"))).toBe(false);
    expect(existsSync(join(dir, "src/course-capture.json"))).toBe(false);
    expect(lines.at(-1)).toMatch(/^12 source files written into /);
    await expect(courseCommand("source", {}, { harnessVersion: "x", log: () => {} })).rejects.toThrow(CourseUsageError);
  });
});
