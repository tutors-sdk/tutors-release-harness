import { describe, expect, it } from "vitest";
import { compareCaptures } from "../src/compare/index.ts";
import { DEFAULT_MASKS_FILE, loadMasks, normalise } from "../src/normalise/masks.ts";
import type { SideCapture, SideName } from "../src/types.ts";
import { capture, journey, page } from "./support/captures.ts";

/** `csp-inline-script-hash`: the policy names SvelteKit's inline script by a hash that differs in every build. */
const masks = loadMasks(DEFAULT_MASKS_FILE);
const ID = "csp-inline-script-hash";

const HASH_A = "'sha256-47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU='";
const HASH_B = "'sha256-uU0nuZNNPgilLlLX2n2r+sSE7+N6U4DukIj3rOLvzek='";
const policy = (script: string) => `default-src 'self'; script-src 'self' ${script}; object-src 'none'`;

const side = (name: SideName, script: string): SideCapture =>
  capture(name, { journeys: [journey({ journey: "reference", pages: [page({ pageKey: "reference:home", path: "/", headers: { "content-security-policy": policy(script) } })] })] });

const diff = (a: string, b: string, mode: "noise" | "release" = "release") =>
  compareCaptures(normalise(side("a", a), masks, mode).capture, normalise(side("b", b), masks, mode).capture, masks);

describe("csp-inline-script-hash mask", () => {
  it("two builds that differ only in the script's hash compare clean, and the mask is counted", () => {
    for (const mode of ["noise", "release"] as const) expect(diff(HASH_A, HASH_B, mode)).toEqual([]);
    expect(normalise(side("a", HASH_A), masks, "release").hits[ID]).toBe(1);
  });

  it("planted: a looser policy still shows", () => {
    for (const looser of ["'unsafe-inline'", `${HASH_B} 'unsafe-inline'`, `${HASH_B} https://esm.sh`, `${HASH_B} ${HASH_A}`, ""]) {
      const hunks = diff(HASH_A, looser);
      expect(hunks, looser).toHaveLength(1);
      expect(hunks[0]!.artefact, looser).toBe("headers");
    }
  });
});
