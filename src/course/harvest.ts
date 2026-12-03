import { parseCourseRef, type CourseRef } from "./ref.ts";
import type { FetchLike } from "./capture.ts";
import { courseAssets } from "./assets.ts";
import { sourceFiles } from "./source.ts";

/**
 * `harness course harvest` (since 1.64.0, docs/course-harvest.md): the courses on catalogue.tutors.dev as reusable
 * cards, for Tutors Studio's card registry. It uses what `course capture` already knows (where a course's tutors.json
 * lives, ref.ts) and reads one file per course, never its content: a card is a title, a summary, a picture's address
 * or an icon, credits, and the tutors.dev link to the course or topic.
 *
 * Licensing: Tutors courses carry no licence in tutors.json, and most course repositories have none, so a card
 * records `licence: null` and `reuse: "link"` unless the course's properties.yaml names a licence. A link card copies
 * nothing of the course: Studio may show the picture from the course's own host, but copies it only when the licence
 * allows (ADR 0080 in tutors-studio).
 *
 * Self-contained like capture.ts (node built-ins and `fetch`), and the catalogue is read through a `CatalogueReader`
 * so the tests need no browser.
 */

export const CARDS_SCHEMA = "tutors-card-catalogue/1";
export const CARDS_FILE = "catalogue-cards.json";
export const CATALOGUE = "https://catalogue.tutors.dev";
export const READER = "https://tutors.dev";
/** The catalogue page lists a course from this many visits (apps/catalogue/src/routes/+page.ts in the mono-repo). */
export const MIN_VISITS = 20;

/** One row of `tutors-connect-courses`, as the catalogue page reads it. */
export interface CatalogueRow {
  course_id: string;
  visit_count?: number | null;
  visited_at?: string | null;
  course_record?: { title?: string; img?: string | null; icon?: Icon | null; credits?: string; private?: boolean; [key: string]: unknown } | null;
}

export interface Icon {
  type: string;
  color?: string;
}

export interface Card {
  /** The learning object's id: the course id, or the topic's folder. */
  id: string;
  title: string;
  /** Plain text, one line. */
  summary: string;
  /** Where the card's picture is served, on the course's own host; never copied by the harvest. */
  img: string | null;
  icon: Icon | null;
  /** The page on tutors.dev the card opens. */
  link: string;
}

/** One step of a lab (since 1.65.0): the finest card, a title and the step's page. */
export interface StepCard {
  id: string;
  title: string;
  link: string;
}

/**
 * One thing in a topic that has a page of its own on tutors.dev (since 1.65.0): a talk, lab, note, tutorial,
 * notebook, quiz, whiteboard, panel talk or video, with a lab's steps.
 */
export interface ItemCard extends Card {
  /** The Tutors type: "talk", "lab", "note", ... */
  type: string;
  /** The item's folder inside the course: `unit-1/topic-01/book-lab`. */
  path: string;
  /** A lab's steps, in order; empty for anything else. */
  steps: StepCard[];
}

export interface TopicCard extends Card {
  /** The topic's folder inside the course: `unit-1/topic-01`. */
  path: string;
  /** What the topic holds that has a page of its own, in topic order (since 1.65.0). */
  items: ItemCard[];
}

export interface CourseCard extends Card {
  credits: string;
  visits: number;
  lastVisit: string | null;
  /** An SPDX identifier the course's properties.yaml names, or null: most courses name none. */
  licence: string | null;
  /** "link": only the card and its link may be used; "licensed": the licence says what more may be reused. */
  reuse: "link" | "licensed";
  topics: TopicCard[];
}

export interface CardCatalogue {
  schema: typeof CARDS_SCHEMA;
  source: string;
  harvestedAt: string;
  harness: { version: string };
  /** Courses the catalogue lists that are here as cards. */
  courses: CourseCard[];
  /** Courses the catalogue lists that are not, and why. */
  passed: { id: string; reason: string }[];
}

export const CONTENT_SCHEMA = "tutors-card-content/1";

/**
 * A course's content for Tutors Studio (since 1.66.0): its writing as the source files a lecturer writes
 * (src/course/source.ts), and the path of every file it serves from its own host (pictures, PDFs, archives), which
 * Studio downloads from `origin` when a card is added. One file per course, `content/<id>.json` on the cards branch.
 */
export interface CourseContent {
  schema: typeof CONTENT_SCHEMA;
  id: string;
  origin: string;
  files: Record<string, string>;
  assets: string[];
}

/** A course's content from its tutors.json. Pure. */
export function contentOf(tree: Lo, ref: CourseRef): CourseContent {
  const files: Record<string, string> = {};
  for (const file of sourceFiles(tree)) files[file.path] = file.content;
  const assets = [...new Set(courseAssets(tree).assets.map((a) => a.path))].filter((path) => !(path in files)).sort();
  return { schema: CONTENT_SCHEMA, id: ref.id, origin: ref.origin, files, assets };
}

/** Reads the catalogue's rows: in Chromium in a run, from a file or a fake in the tests. */
export type CatalogueReader = () => Promise<CatalogueRow[]>;

export interface HarvestOptions {
  read: CatalogueReader;
  harnessVersion: string;
  minVisits?: number;
  /** At most this many courses, busiest first (0 is all). */
  limit?: number;
  concurrency?: number;
  fetch?: FetchLike;
  now?: () => Date;
  log?: (line: string) => void;
  timeoutMs?: number;
  /** Since 1.66.0: each course's content (contentOf) is handed here as it is read, to be written. */
  content?: (content: CourseContent) => void;
}

const USER_AGENT = "tutors-release-harness course harvest (+https://github.com/tutors-sdk/tutors-release-harness)";
const PLACEHOLDER = "{{COURSEURL}}";
/** Ids the reader never counts as a course of its own (packages/svelte/connect/src/utils/allCourseAccess.ts). */
const NOT_A_COURSE = /^(main--|master--|deploy-preview--)|-{2}/;

type Lo = Record<string, unknown>;

const text = (v: unknown): string => (typeof v === "string" ? v : "");

/** Markdown to one line of plain text, at most `max` characters. Pure. */
export function plain(markdown: unknown, max = 240): string {
  const line = text(markdown)
    .replace(/<[^>]*>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_`#>]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return line.length > max ? `${line.slice(0, max - 1).trimEnd()}…` : line;
}

/** An icon as Tutors writes it (properties.icon or frontMatter.icon), or null. Pure. */
export function iconOf(value: unknown): Icon | null {
  if (!value || typeof value !== "object") return null;
  const { type, color } = value as { type?: unknown; color?: unknown };
  if (typeof type !== "string" || !type.trim()) return null;
  return typeof color === "string" && color.trim() ? { type: type.trim(), color: color.trim() } : { type: type.trim() };
}

/** A tutors.json address on the course's host: {{COURSEURL}} resolved, anything else kept only if it is https. Pure. */
export function hosted(value: unknown, origin: string): string | null {
  const v = text(value).trim();
  if (!v) return null;
  if (v.includes(PLACEHOLDER)) return v.replace(/^https?:\/\/\{\{COURSEURL\}\}/, origin);
  return /^https:\/\//.test(v) ? v : null;
}

/** An SPDX-looking licence from a course's properties, or null. Pure. */
export function licenceOf(properties: unknown): string | null {
  if (!properties || typeof properties !== "object") return null;
  const p = properties as Record<string, unknown>;
  const raw = text(p.licence ?? p.license).trim();
  const id = "[A-Za-z0-9][A-Za-z0-9.+-]*";
  return new RegExp(`^${id}( (AND|OR|WITH) ${id})*$`).test(raw) ? raw : null;
}

/** The types with a page of their own on tutors.dev, as the reader routes them (apps/reader/src/routes/(course-reader)). */
export const ITEM_PAGES = ["talk", "lab", "note", "notebook", "quiz", "tutorial", "whiteboard", "paneltalk", "video"];
const PAGE = new RegExp(`^/(${ITEM_PAGES.join("|")})/\\{\\{COURSEURL\\}\\}/(.+?)/*$`);

/** A route inside the course as its tutors.dev page and its folder, or null for one that leaves the course. Pure. */
function pageOf(route: unknown, ref: CourseRef): { link: string; path: string } | null {
  const m = PAGE.exec(text(route));
  return m ? { link: `${READER}/${m[1]}/${ref.id}/${m[2]}`, path: m[2]! } : null;
}

/** A lab's steps, hidden ones left out. Pure. */
function stepsOf(lab: Lo, ref: CourseRef): StepCard[] {
  return (Array.isArray(lab.los) ? (lab.los as Lo[]) : []).flatMap((step) => {
    if (!step || typeof step !== "object" || step.hide === true || step.type !== "step") return [];
    const page = pageOf(step.route, ref);
    if (!page) return [];
    const id = text(step.id) || page.path.split("/").at(-1)!;
    return [{ id, title: plain(step.title, 120) || plain(step.shortTitle, 120) || id, link: page.link }];
  });
}

/**
 * What a topic holds that has a page of its own on tutors.dev, under its units and sides too, in topic order: the
 * item's page (a video's page for a panel video), title, summary, picture or icon, and a lab's steps. Pure.
 */
export function itemsOf(topic: Lo, ref: CourseRef): ItemCard[] {
  const out: ItemCard[] = [];
  const visit = (lo: Lo) => {
    if (lo.hide === true) return;
    const type = text(lo.type);
    if (type === "unit" || type === "side") {
      for (const child of Array.isArray(lo.los) ? lo.los : []) if (child && typeof child === "object") visit(child as Lo);
      return;
    }
    const page = pageOf(lo.route, ref) ?? (type === "panelvideo" ? pageOf(lo.video, ref) : null);
    if (!page) return;
    const id = text(lo.id) || page.path.split("/").at(-1)!;
    out.push({
      id,
      type,
      path: page.path,
      title: plain(lo.title, 120) || id,
      summary: plain(lo.summary, 160),
      img: hosted(lo.img, ref.origin),
      icon: iconOf((lo.frontMatter as Lo | undefined)?.icon),
      link: page.link,
      steps: type === "lab" ? stepsOf(lo, ref) : []
    });
  };
  for (const child of Array.isArray(topic.los) ? topic.los : []) if (child && typeof child === "object") visit(child as Lo);
  return out;
}

/** Every topic a course shows (under units and sides too), in course order, hidden ones left out. Pure. */
export function topicsOf(tree: Lo, ref: CourseRef): TopicCard[] {
  const out: TopicCard[] = [];
  const visit = (lo: Lo) => {
    if (lo.hide === true) return;
    const route = text(lo.route);
    if (lo.type === "topic" && route.includes(PLACEHOLDER)) {
      const path = route.slice(route.indexOf(PLACEHOLDER) + PLACEHOLDER.length).replace(/^\/+|\/+$/g, "");
      out.push({
        id: text(lo.id) || path.split("/").at(-1)!,
        path,
        title: plain(lo.title, 120) || path,
        summary: plain(lo.summary),
        img: hosted(lo.img, ref.origin),
        icon: iconOf((lo.frontMatter as Lo | undefined)?.icon),
        link: `${READER}/topic/${ref.id}/${path}`,
        items: itemsOf(lo, ref)
      });
      return;
    }
    if (Array.isArray(lo.los)) for (const child of lo.los) if (child && typeof child === "object") visit(child as Lo);
  };
  if (Array.isArray(tree.los)) for (const child of tree.los) if (child && typeof child === "object") visit(child as Lo);
  return out;
}

/** A course's card from its catalogue row and its tutors.json. Pure. */
export function courseCard(row: CatalogueRow, tree: Lo, ref: CourseRef): CourseCard {
  const record = row.course_record ?? {};
  const properties = (tree.properties ?? {}) as Lo;
  const licence = licenceOf(properties);
  const icon = iconOf(properties.icon) ?? iconOf(record.icon);
  return {
    id: ref.id,
    title: plain(tree.title, 120) || plain(record.title, 120) || ref.id,
    summary: plain(tree.summary),
    img: icon ? null : hosted(tree.img, ref.origin) ?? hosted(record.img, ref.origin),
    icon,
    link: `${READER}/course/${ref.id}`,
    credits: plain(properties.credits ?? record.credits, 120),
    visits: row.visit_count ?? 0,
    lastVisit: row.visited_at ?? null,
    licence,
    reuse: licence ? "licensed" : "link",
    topics: topicsOf(tree, ref)
  };
}

async function readTree(ref: CourseRef, o: HarvestOptions): Promise<{ tree?: Lo; reason?: string }> {
  const doFetch = o.fetch ?? (globalThis.fetch as FetchLike);
  try {
    const res = await doFetch(`${ref.origin}/tutors.json`, { signal: AbortSignal.timeout(o.timeoutMs ?? 30_000), headers: { "user-agent": USER_AGENT } });
    if (!res.ok) {
      await res.body?.cancel();
      return { reason: res.status === 401 || res.status === 403 ? `HTTP ${res.status}: asks for a sign-in` : `HTTP ${res.status} for tutors.json` };
    }
    const tree = JSON.parse(await res.text()) as Lo;
    if (!tree || tree.type !== "course") return { reason: "tutors.json is not a course" };
    if (tree.authLevel !== undefined && Number(tree.authLevel) > 0) return { reason: "the course asks students to sign in" };
    return { tree };
  } catch (e) {
    return { reason: e instanceof SyntaxError ? "tutors.json is not JSON" : e instanceof Error ? e.message : String(e) };
  }
}

/** The catalogue's courses, each read once, as cards. Never throws for one course: it is passed over with a reason. */
export async function harvestCatalogue(o: HarvestOptions): Promise<CardCatalogue> {
  const log = o.log ?? (() => {});
  const min = o.minVisits ?? MIN_VISITS;
  const rows = await o.read();
  log(`catalogue: ${rows.length} rows`);
  const passed: CardCatalogue["passed"] = [];
  const seen = new Set<string>();
  const wanted: { row: CatalogueRow; ref: CourseRef }[] = [];
  for (const row of [...rows].sort((a, b) => (b.visit_count ?? 0) - (a.visit_count ?? 0))) {
    const id = text(row.course_id).trim();
    if (!id || seen.has(id)) continue;
    seen.add(id);
    if ((row.visit_count ?? 0) < min) continue; // The catalogue does not list it either.
    if (row.course_record?.private === true) {
      passed.push({ id, reason: "private" });
      continue;
    }
    if (NOT_A_COURSE.test(id)) {
      passed.push({ id, reason: "a preview or branch deploy, not a course" });
      continue;
    }
    try {
      wanted.push({ row, ref: parseCourseRef(id) });
    } catch {
      passed.push({ id, reason: "not a course id" });
    }
  }
  const take = o.limit ? wanted.slice(0, o.limit) : wanted;
  const cards: (CourseCard | undefined)[] = new Array(take.length);
  let next = 0;
  const work = async () => {
    while (next < take.length) {
      const i = next++;
      const { row, ref } = take[i]!;
      const { tree, reason } = await readTree(ref, o);
      if (tree) {
        cards[i] = courseCard(row, tree, ref);
        o.content?.(contentOf(tree, ref));
      }
      else passed.push({ id: ref.id, reason: reason ?? "unreadable" });
      const items = tree ? cards[i]!.topics.reduce((n, t) => n + t.items.length, 0) : 0;
      log(`${tree ? "card  " : "passed"} ${ref.id}${tree ? ` (${cards[i]!.topics.length} topics, ${items} items)` : `: ${reason}`}`);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(o.concurrency ?? 8, take.length)) }, work));
  return {
    schema: CARDS_SCHEMA,
    source: CATALOGUE,
    harvestedAt: (o.now?.() ?? new Date()).toISOString(),
    harness: { version: o.harnessVersion },
    courses: cards.filter((c): c is CourseCard => c !== undefined),
    passed: passed.sort((a, b) => a.id.localeCompare(b.id))
  };
}

/** Rows from a file: the rows array itself, or `{ rows }`. */
export function rowsFrom(json: unknown): CatalogueRow[] {
  const rows = Array.isArray(json) ? json : (json as { rows?: unknown } | null)?.rows;
  if (!Array.isArray(rows)) throw new Error("expected an array of tutors-connect-courses rows, or { rows: [...] }");
  return rows.filter((r): r is CatalogueRow => !!r && typeof r === "object" && typeof (r as CatalogueRow).course_id === "string");
}

/**
 * The catalogue page in Chromium: the rows it reads from its database, as it reads them (the response to its
 * `tutors-connect-courses` request). If the page read none that way, the course cards it drew, by their links.
 */
export function browserCatalogue(url = CATALOGUE, timeoutMs = 60_000): CatalogueReader {
  return async () => {
    const { chromium } = await import("playwright");
    const browser = await chromium.launch();
    try {
      const page = await (await browser.newContext({ userAgent: USER_AGENT })).newPage();
      const rows: CatalogueRow[] = [];
      const reads: Promise<void>[] = [];
      page.on("response", (res) => {
        if (!/tutors-connect-courses/.test(res.url()) || res.request().method() !== "GET" || !res.ok()) return;
        reads.push(
          res
            .json()
            .then((body: unknown) => {
              if (Array.isArray(body)) rows.push(...rowsFrom(body));
            })
            .catch(() => {})
        );
      });
      await page.goto(url, { waitUntil: "networkidle", timeout: timeoutMs });
      await Promise.all(reads);
      if (rows.length) return rows;
      // Drawn cards: a link to <reader>/course/<id> with the course's title in it. The page shows only courses at or
      // over its visit floor, so each counts as listed.
      const drawn = await page.evaluate(() =>
        [...document.querySelectorAll("a[href*='/course/']")].map((a) => ({ href: (a as HTMLAnchorElement).href, title: (a.textContent ?? "").trim() }))
      );
      const out = new Map<string, CatalogueRow>();
      for (const { href, title } of drawn) {
        const m = /\/course\/([^/?#]+)/.exec(href);
        if (m && !out.has(m[1]!)) out.set(m[1]!, { course_id: decodeURIComponent(m[1]!), visit_count: MIN_VISITS, course_record: { title } });
      }
      return [...out.values()];
    } finally {
      await browser.close();
    }
  };
}
