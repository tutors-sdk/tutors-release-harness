import type { FetchLike } from "../course/capture.ts";
import { jsrSpecs, resolveJsr, type JsrResolution } from "./jsr.ts";
import { npmSpecs, resolveNpm, type NpmResolution } from "./npm.ts";

/**
 * Can the standard build command run at all (since 1.63.0; npm since 1.67.0, docs/validate-forecast.md)? Up to
 * mono-repo 17.x the template ran the course tools from JSR under Deno (`deno run -A jsr:@tutors/tutors-create@^5.4.0
 * validate && deno run -A jsr:@tutors/tutors`); from 18.0.0 (#641) it runs them from npm under Node
 * (`npx --yes tutors@5 validate && npx --yes tutors@5 build`). The check reads whichever the command names.
 */

/** Where a lecturer's build gets the Tutors course tools from: JSR under Deno, npm under Node, both, or neither. */
export type ToolsChannel = "jsr" | "npm" | "both" | "none";

export type ToolResolution = (JsrResolution & { registry: "jsr" }) | NpmResolution;

/** The build command of a netlify.toml, or of the template source that writes one (`command = "..."`). */
export function buildCommand(text: string): string | undefined {
  return /^\s*command\s*=\s*"([^"]*)"/m.exec(text)?.[1];
}

/** Which registry a build command takes the course tools from. */
export function channelOf(command: string): ToolsChannel {
  const jsr = jsrSpecs(command).length > 0;
  const npm = npmSpecs(command).length > 0;
  return jsr && npm ? "both" : jsr ? "jsr" : npm ? "npm" : "none";
}

export interface DeployCheck {
  command: string;
  channel: ToolsChannel;
  specs: ToolResolution[];
  /** True when every package in the command resolves to a version that can run it. */
  ok: boolean;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Whether every package the standard build command runs exists on its registry, and the one run as `validate` has it. */
export async function checkDeployCommand(templateText: string, fetch: FetchLike): Promise<DeployCheck> {
  const command = buildCommand(templateText);
  if (command === undefined) throw new Error("the template has no build command (command = \"...\")");
  const runsValidate = (spec: string) => new RegExp(`${escape(spec)}\\s+validate\\b`).test(command);
  const specs: ToolResolution[] = [];
  for (const spec of jsrSpecs(command)) specs.push({ ...(await resolveJsr(spec, fetch, runsValidate(spec.spec))), registry: "jsr" });
  for (const spec of npmSpecs(command)) specs.push(await resolveNpm(spec, fetch, runsValidate(spec.spec)));
  return { command, channel: channelOf(command), specs, ok: specs.every((s) => s.problem === undefined) };
}

const CHANNEL_WORDS: Record<ToolsChannel, string> = {
  jsr: "JSR, run by Deno",
  npm: "npm, run by Node (npx)",
  both: "JSR and npm",
  none: "no registry the harness knows"
};

export const channelWords = (c: ToolsChannel) => CHANNEL_WORDS[c];

export interface ChannelShift {
  a: { ref: string; command?: string; channel: ToolsChannel };
  b: { ref: string; command?: string; channel: ToolsChannel };
  moved: boolean;
}

/**
 * How lecturers get the course tools at two mono-repo refs (since 1.67.0): the template's build command at each.
 * Release mode diffs images, and the course tools are in none of them, so a move between registries is otherwise
 * invisible to a release run. The release workflow prints this beside the gate so the move is stated, not inferred.
 */
export function channelShift(a: { ref: string; template?: string }, b: { ref: string; template?: string }): ChannelShift {
  const side = (s: { ref: string; template?: string }) => {
    const command = s.template === undefined ? undefined : buildCommand(s.template);
    return { ref: s.ref, ...(command !== undefined ? { command } : {}), channel: command === undefined ? ("none" as const) : channelOf(command) };
  };
  const sa = side(a);
  const sb = side(b);
  return { a: sa, b: sb, moved: sa.channel !== sb.channel };
}

/** Known mono-repo changes behind a move, by the channel moved to, so the report names the PR rather than leaving it unexplained. */
const MOVES: Partial<Record<`${ToolsChannel}->${ToolsChannel}`, string>> = {
  "jsr->npm":
    "mono-repo #641 (issue #640, released in 18.0.0) moved the course tools from JSR and Deno to npm and Node in one step: one program, `tutors` on npm, replaces @tutors/tutors, @tutors/tutors-lite and @tutors/tutors-create on JSR; #666 holds the JSR forwarders back (PUBLISH_JSR_FORWARDERS)"
};

export function channelShiftText(s: ChannelShift, deploy?: DeployCheck): string {
  const lines: string[] = [];
  const say = (x: ChannelShift["a"]) => (x.command ? `${channelWords(x.channel)}: \`${x.command}\`` : "no template found");
  if (s.moved) {
    lines.push(`The course tools moved from ${channelWords(s.a.channel)} to ${channelWords(s.b.channel)} between ${s.a.ref} and ${s.b.ref}.`);
    lines.push(`- ${s.a.ref}: ${say(s.a)}`);
    lines.push(`- ${s.b.ref}: ${say(s.b)}`);
    const why = MOVES[`${s.a.channel}->${s.b.channel}`];
    lines.push(why ? `Explained: ${why}.` : "Unexplained: no known mono-repo change names this move.");
    lines.push("No image carries the course tools, so this move shows in no image difference; a lecturer sees it at their next Netlify build.");
  } else {
    lines.push(`The course tools come from ${channelWords(s.b.channel)} at both ${s.a.ref} and ${s.b.ref}: ${s.b.command ? `\`${s.b.command}\`` : "no template found"}.`);
  }
  if (deploy) {
    for (const r of deploy.specs) {
      const when = r.registry === "npm" && r.published ? `, published ${r.published.slice(0, 10)}` : "";
      lines.push(r.problem ? `- FAIL ${r.spec} (${r.registry}): ${r.problem}.` : `- ok ${r.spec} (${r.registry}) -> ${r.version}${when}${r.hasValidate ? ", has validate" : ""}`);
    }
    lines.push(deploy.ok ? `A course built from ${s.b.ref}'s template can deploy today.` : `A course built from ${s.b.ref}'s template fails its Netlify deploy until the registry has what the command names.`);
  }
  return lines.join("\n") + "\n";
}
