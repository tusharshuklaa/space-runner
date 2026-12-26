import { describe, expect, test } from "bun:test";
import { actTiming } from "pixelfx";
import { CANDIDATES } from "../candidates.js";
import { TRIAL_RAMP } from "../trial-ramp.js";
import { createPlayer } from "../create-player.js";

// Expected meta: independent literals from exploration notes (verified
// against installed pixelfx 0.3.1#5294518 source during this trial).
const EXPECTED: Record<string, { size: number[]; origin: number[]; duration: number; loop: boolean; fps: number; actor?: number }> = {
  "scifi/force-field": { size: [184, 104], origin: [76, 84], duration: 2.4, loop: true, fps: 30, actor: 2 },
  "scifi/jetpack": { size: [96, 116], origin: [48, 30], duration: 2.0, loop: true, fps: 30 },
  "scifi/emp-blast": { size: [152, 116], origin: [76, 84], duration: 3.2, loop: false, fps: 30 },
  "scifi/glitch": { size: [88, 64], origin: [44, 54], duration: 2.4, loop: true, fps: 30, actor: 2 },
  "scifi/hologram": { size: [112, 104], origin: [56, 92], duration: 4.0, loop: true, fps: 30 },
  "ui/coin-collect": { size: [176, 116], origin: [60, 102], duration: 2.45, loop: false, fps: 30 },
  "pickups/collect-burst": { size: [112, 108], origin: [56, 94], duration: 1.35, loop: false, fps: 30 },
  "ui/crit-number": { size: [152, 120], origin: [76, 60], duration: 1.5, loop: false, fps: 30 },
};

const byId = (id: string) => CANDIDATES.find((c) => c.id === id)!;
const nonTransparent = (out: Uint8ClampedArray) => {
  let n = 0;
  for (let i = 3; i < out.length; i += 4) if (out[i] !== 0) n++;
  return n;
};

function runFull(mod: (typeof CANDIDATES)[number]["mod"], opts: Record<string, unknown> = {}) {
  const player = createPlayer(mod, { seed: 1, ...opts });
  const out = new Uint8ClampedArray(player.w * player.h * 4);
  const steps = Math.ceil(mod.meta.duration * 120) + 2; // 120 Hz substepping
  let peak = 0;
  let firstInk = -1;
  const colors = new Set<string>();
  for (let i = 0; i < steps; i++) {
    player.step(out, 1 / 120);
    const ink = nonTransparent(out);
    if (ink > 0 && firstInk < 0) firstInk = i;
    peak = Math.max(peak, ink / (player.w * player.h));
    if (i % 12 === 0) {
      for (let j = 0; j < out.length; j += 4) {
        if (out[j + 3]! > 0) colors.add(`${out[j]},${out[j + 1]},${out[j + 2]}`);
      }
    }
  }
  return { player, peak, firstInk, colors };
}

describe("candidate registry", () => {
  test("covers exactly the eight ticket effects, each mapped to a game moment", () => {
    expect(CANDIDATES.map((c) => c.id).sort()).toEqual(Object.keys(EXPECTED).sort());
    const moments = new Set(CANDIDATES.map((c) => c.moment));
    expect(moments.size).toBeGreaterThanOrEqual(3);
    expect(CANDIDATES.every((c) => c.moment.length > 0)).toBe(true);
  });

  test("meta matches exploration table for every effect", () => {
    for (const c of CANDIDATES) {
      const e = EXPECTED[c.id]!;
      expect(c.mod.meta.size).toEqual(e.size);
      expect(c.mod.meta.origin).toEqual(e.origin);
      expect(c.mod.meta.duration).toBe(e.duration);
      expect(c.mod.meta.loop).toBe(e.loop);
      expect(c.mod.meta.fps).toBe(e.fps);
      expect(c.mod.meta.actor).toBe(e.actor);
    }
  });

  test("crit-number is wired to Score pops: +10 Beam clear, +5 Debris", () => {
    const crit = byId("ui/crit-number");
    expect(crit.options).toMatchObject({ text: "+10", label: "BEAM" });
    const player = createPlayer(crit.mod, { seed: 1, text: "+5", label: "DEBRIS" });
    expect(player.fx.options).toMatchObject({ text: "+5", label: "DEBRIS" });
  });
});

describe("full-duration runs at 120 Hz", () => {
  for (const c of CANDIDATES) {
    test(`${c.id} produces pixels, advances, and ${c.mod.meta.loop ? "keeps looping past duration" : "finishes after duration"}`, () => {
      const { player, peak, firstInk } = runFull(c.mod);
      expect(firstInk).toBeGreaterThanOrEqual(0);
      expect(firstInk).toBeLessThan(30); // ink within first 0.25s
      expect(peak).toBeGreaterThan(0.01); // >1% of frame at peak
      expect(player.fx.t).toBeGreaterThanOrEqual(c.mod.meta.duration);
      if (c.mod.meta.loop) {
        expect(player.done()).toBe(false);
      } else {
        expect(player.done()).toBe(true);
      }
    });
  }
});

describe("palette recolor", () => {
  test("options.palette is the trial ramp resampled to each effect's default length (ends preserved)", () => {
    for (const c of CANDIDATES) {
      const player = createPlayer(c.mod, { seed: 1 });
      const wantLen = c.mod.meta.options.palette.length;
      expect(player.fx.options.palette).toHaveLength(wantLen);
      expect(player.fx.options.palette[0]).toBe(TRIAL_RAMP[0]);
      expect(player.fx.options.palette.at(-1)).toBe(TRIAL_RAMP.at(-1));
      if (wantLen === 8) expect(player.fx.options.palette).toEqual(TRIAL_RAMP);
    }
    // glitch default is 7 steps: fit() samples indices 0,1,2,4,5,6,7 of the 8-step ramp
    const glitch = createPlayer(byId("scifi/glitch").mod, { seed: 1 });
    expect(glitch.fx.options.palette).toEqual(
      [0, 1, 2, 4, 5, 6, 7].map((i) => TRIAL_RAMP[i]),
    );
  });

  test("recolored output pixels differ from default-palette output", () => {
    for (const c of CANDIDATES) {
      const recolored = runFull(c.mod, { palette: TRIAL_RAMP });
      const fallback = runFull(c.mod, { palette: c.mod.meta.options.palette });
      expect(recolored.colors.size).toBeGreaterThan(0);
      expect(fallback.colors.size).toBeGreaterThan(0);
      // Sampled opaque RGB sets must not be identical under recolor.
      const same = [...recolored.colors].every((col) => fallback.colors.has(col));
      expect(same).toBe(false);
    }
  });
});

describe("actor-act timing (loop/actor effects)", () => {
  test("force-field act: windup 0, hits at 0.42s/1.5s with freezes", () => {
    const timing = actTiming(byId("scifi/force-field").mod);
    expect(timing?.windup === 0).toBe(true); // actTiming returns -0 for from=0
    expect(timing?.hits).toEqual([
      expect.objectContaining({ t: 0.42, freeze: 0.07 }),
      expect.objectContaining({ t: 1.5, freeze: 0.03 }),
    ]);
  });

  test("glitch act is on-body with snap poses and no hits", () => {
    const timing = actTiming(byId("scifi/glitch").mod);
    expect(timing?.onBody).toBe(true);
    expect(timing?.hits).toEqual([]);
    expect(timing?.poses.some((p) => p.how === "snap")).toBe(true);
  });

  test("pure/create effects without act report null timing", () => {
    expect(actTiming(byId("scifi/jetpack").mod)).toBeNull();
    expect(actTiming(byId("ui/crit-number").mod)).toBeNull();
  });
});
