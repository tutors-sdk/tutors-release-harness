import { stringify } from "yaml";

/**
 * `harness course source` (since 1.66.0, docs/course-harvest.md): a captured course turned back into the folder a
 * lecturer writes, so its topics, talks, labs and steps can be copied into another course (Tutors Studio's cards).
 *
 * A capture holds tutors.json and every file it names, each at the path it had in the course's own folder: the
 * generator (the mono-repo's packages/jsr/gen) copies pictures, PDFs and archives to the same path it found them. What
 * a capture lacks is the writing, which the generator read from markdown into tutors.json: each learning object's
 * `contentMd` is its key file's body and `frontMatter` its front matter, a lab's steps are its chapter files in order,
 * a web link's `route` is its weburl, a video's ids are its videoid file. `sourceFiles` writes those back, named as
 * Tutors names them, beside the captured files. The folder each learning object goes in is its `id`, which is its
 * folder's name (gen `getId`).
 *
 * Pure, so the tests need no course host.
 */

export interface SourceFile {
  /** From the course folder's root, `/`-separated: `unit-1/topic-01/book-lab/01.Setup.md`. */
  path: string;
  content: string;
}

type Lo = Record<string, unknown>;

const text = (v: unknown): string => (typeof v === "string" ? v : "");
const SAFE = /^[^/\\:*?"<>|]+$/;
const join = (folder: string, name: string) => (folder === "" ? name : `${folder}/${name}`);

/** A markdown file as the generator read it: front matter, when there was any, then the body. Pure. */
export function markdownFile(frontMatter: unknown, body: unknown): string {
  const attributes = frontMatter && typeof frontMatter === "object" && Object.keys(frontMatter).length > 0 ? stringify(frontMatter).trimEnd() : "";
  const text_ = text(body).replace(/\s+$/, "");
  return `${attributes ? `---\n${attributes}\n---\n\n` : ""}${text_}\n`;
}

/** A key file for a learning object that has no writing of its own: its title and summary. Pure. */
const titled = (lo: Lo) => `# ${text(lo.title).trim() || text(lo.id)}\n\n${text(lo.summary).trim()}\n`.replace(/\n\n\n$/, "\n");

function videoidFile(lo: Lo): string | null {
  const ids = (lo.videoids as { videoIds?: { service?: unknown; id?: unknown }[] } | undefined)?.videoIds ?? [];
  const lines = ids.flatMap((v) => (text(v.id) ? [text(v.service) === "youtube" || !text(v.service) ? text(v.id) : `${text(v.service)}=${text(v.id)}`] : []));
  return lines.length > 0 ? `${lines.join("\n")}\n` : null;
}

/** The key markdown file each type is read from (the generator takes any .md; Studio's card pages are named so). */
function keyFile(type: string): string {
  return `${type}.md`;
}

/**
 * The writing of a course as source files (`course.md`, `properties.yaml`, each topic's `topic.md`, each talk's
 * `talk.md` or `talk.marp`, each lab's numbered steps, notes, web links' `weburl`, videos' `videoid`), to lay beside
 * its captured files. A learning object whose id is not a safe folder name is left out. Pure.
 */
export function sourceFiles(tree: Lo): SourceFile[] {
  const out: SourceFile[] = [];
  out.push({ path: "course.md", content: text(tree.contentMd).trim() ? markdownFile(tree.frontMatter, tree.contentMd) : titled(tree) });
  const properties = tree.properties;
  if (properties && typeof properties === "object" && Object.keys(properties).length > 0) out.push({ path: "properties.yaml", content: stringify(properties) });
  const visit = (lo: Lo, parent: string) => {
    const type = text(lo.type);
    // The folder's name: its id, or the last part of its route when it has none.
    const id = text(lo.id) || (text(lo.route).split("{{COURSEURL}}")[1] ?? "").replace(/\/+$/, "").split("/").at(-1) || "";
    if (id === "" && Array.isArray(lo.los)) {
      // A unit with no name of its own: its learning objects belong to the folder it is in.
      for (const child of lo.los as Lo[]) if (child && typeof child === "object") visit(child, parent);
      return;
    }
    if (!SAFE.test(id) || id === "." || id === ".." || !type) return;
    const folder = join(parent, id);
    const video = videoidFile(lo);
    if (video) out.push({ path: join(folder, "videoid"), content: video });
    if (type === "lab") {
      const steps = (Array.isArray(lo.los) ? (lo.los as Lo[]) : []).filter((s) => s && s.type === "step");
      steps.forEach((step, at) => {
        const name = text(step.shortTitle) || text(step.id) || `Step-${at + 1}`;
        if (!SAFE.test(name)) return;
        out.push({ path: join(folder, `${String(at + 1).padStart(2, "0")}.${name}.md`), content: markdownFile(step.frontMatter, step.contentMd) });
      });
      return;
    }
    const body = text(lo.contentMd).trim();
    if (type === "talk" && !text(lo.pdf) && body) out.push({ path: join(folder, "talk.marp"), content: markdownFile(lo.frontMatter, lo.contentMd) });
    else out.push({ path: join(folder, keyFile(type)), content: body ? markdownFile(lo.frontMatter, lo.contentMd) : titled(lo) });
    if (type === "web" && /^https?:\/\//.test(text(lo.route))) out.push({ path: join(folder, "weburl"), content: `${text(lo.route)}\n` });
    if (type === "github" && /^https?:\/\//.test(text(lo.route))) out.push({ path: join(folder, "githubid"), content: `${text(lo.route)}\n` });
    for (const child of Array.isArray(lo.los) ? (lo.los as Lo[]) : []) if (child && typeof child === "object") visit(child, folder);
  };
  for (const child of Array.isArray(tree.los) ? (tree.los as Lo[]) : []) if (child && typeof child === "object") visit(child, "");
  return out;
}
