import type { FetchLike } from "../course/capture.ts";
import { pick } from "./jsr.ts";
import { bothLayouts } from "../monorepo-layout.ts";

/**
 * What an npm package in a lecturer's netlify.toml resolves to today (since 1.67.0, docs/validate-forecast.md).
 * Mono-repo 18.0.0 (#641, issue #640) moved the course tools from JSR and Deno to npm and Node: the standard template
 * builds with `npx --yes tutors@5 validate && npx --yes tutors@5 build`, one program, `tutors` on npm. A range npm
 * cannot satisfy fails every course built from the template, and so does a `tutors` that is not the Tutors program
 * (the name's versions before 5.4.0 are Eamonn's 2022 static site generator, which has no validate).
 */

export interface NpmSpec {
  /** The package as written after npx, e.g. tutors@5. */
  spec: string;
  /** The package name, scope included (@scope/name). */
  name: string;
  /** The range after the @; "" when none is written (npx takes the latest). */
  range: string;
}

const SPEC = /\bnpx\s+(?:(?:--yes|-y|--quiet|-q)\s+)*((?:@[a-z0-9-]+\/)?[a-z0-9][a-z0-9._-]*)(?:@([~^]?[0-9][0-9.]*))?/g;

/** Every package an `npx` in a text runs, in order, once each. */
export function npmSpecs(text: string): NpmSpec[] {
  const seen = new Set<string>();
  const out: NpmSpec[] = [];
  for (const m of text.matchAll(SPEC)) {
    const spec = m[2] ? `${m[1]}@${m[2]}` : m[1]!;
    if (seen.has(spec)) continue;
    seen.add(spec);
    out.push({ spec, name: m[1]!, range: m[2] ?? "" });
  }
  return out;
}

/** Where the Tutors program is built in the mono-repo: a version published from anywhere else is not it. */
export const TUTORS_PROGRAM_DIRECTORY = "packages/npm/tutors";
/** Since 1.68.1 the program is published from src/apps/cli/npm/tutors after the mono-repo's restructure: either is it. */
const TUTORS_PROGRAM_DIRECTORIES = bothLayouts(TUTORS_PROGRAM_DIRECTORY);

export interface NpmResolution {
  spec: string;
  registry: "npm";
  /** The version npx would run; undefined when npm has none in range (or the package at all). */
  version?: string;
  /** npm's latest dist-tag, for the message. */
  latest?: string;
  /** When that version was published, from the packument's time map. */
  published?: string;
  /** For a package run as `<spec> validate`: whether that version is the Tutors program, which has validate. */
  hasValidate?: boolean;
  /** Why the package cannot run, in a sentence; undefined when it can. */
  problem?: string;
}

interface Packument {
  "dist-tags"?: { latest?: string };
  versions?: Record<string, { deprecated?: string; repository?: { url?: string; directory?: string } | string }>;
  time?: Record<string, string>;
}

/** Asks registry.npmjs.org what a package resolves to, and, when `needsValidate`, whether that version is the Tutors program. */
export async function resolveNpm(spec: NpmSpec, fetch: FetchLike, needsValidate = false): Promise<NpmResolution> {
  const url = `https://registry.npmjs.org/${spec.name.replace("/", "%2f")}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (res.status === 404) return { spec: spec.spec, registry: "npm", problem: `npm has no package ${spec.name}` };
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  const pkg = (await res.json()) as Packument;
  const latest = pkg["dist-tags"]?.latest;
  const versions = Object.entries(pkg.versions ?? {})
    .filter(([, info]) => !info.deprecated)
    .map(([v]) => v);
  const version = pick(versions, spec.range);
  const base = { spec: spec.spec, registry: "npm" as const, ...(latest ? { latest } : {}) };
  if (!version) return { ...base, problem: `npm has no version of ${spec.name} in ${spec.range || "any range"} (latest ${latest ?? "none"})` };
  const published = pkg.time?.[version];
  const found = { ...base, version, ...(published ? { published } : {}) };
  if (!needsValidate) return found;
  const repo = pkg.versions?.[version]?.repository;
  const hasValidate = typeof repo === "object" && TUTORS_PROGRAM_DIRECTORIES.includes(repo.directory ?? "") && /tutors-sdk\/tutors-mono-repo/.test(repo.url ?? "");
  return {
    ...found,
    hasValidate,
    ...(hasValidate ? {} : { problem: `${spec.name} ${version}, which ${spec.spec} resolves to, is not the Tutors program from the mono-repo's ${TUTORS_PROGRAM_DIRECTORIES.join(" or ")}, so it has no validate command` })
  };
}
