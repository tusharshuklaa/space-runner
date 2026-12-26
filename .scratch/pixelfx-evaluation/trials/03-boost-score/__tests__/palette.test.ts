import { describe, expect, test } from "bun:test";
import { PAL } from "pixelfx";
import { TRIAL_RAMP } from "../trial-ramp.js";

// Trial-only ramp: ADR-0002 mandates one retro ramp but names no colors, and
// no ramp exists in the repo (exploration-verified). Anchors are the repo's
// starColors (#A751CC #DE9AF9 #F9E0F9); dark steps are interpolations.
// This is a trial decision for the design spec, not a production palette.
describe("TRIAL_RAMP (trial-only, starColors-anchored)", () => {
  test("is an 8-step dark-to-bright hex ramp", () => {
    expect(TRIAL_RAMP).toHaveLength(8);
    for (const c of TRIAL_RAMP) expect(c).toMatch(/^#[0-9a-f]{6}$/i);
    const luma = (c: string) =>
      0.299 * parseInt(c.slice(1, 3), 16) + 0.587 * parseInt(c.slice(3, 5), 16) +
      0.114 * parseInt(c.slice(5, 7), 16);
    for (let i = 1; i < TRIAL_RAMP.length; i++) {
      expect(luma(TRIAL_RAMP[i]!)).toBeGreaterThan(luma(TRIAL_RAMP[i - 1]!));
    }
  });

  test("anchors on repo starColors and copies no stock PAL ramp", () => {
    const lower = TRIAL_RAMP.map((c) => c.toLowerCase());
    expect(lower).toContain("#a751cc");
    expect(lower).toContain("#de9af9");
    expect(lower).toContain("#f9e0f9");
    for (const ramp of Object.values(PAL)) {
      expect(lower.join(" ")).not.toBe(ramp.map((c) => c.toLowerCase()).join(" "));
    }
  });
});
