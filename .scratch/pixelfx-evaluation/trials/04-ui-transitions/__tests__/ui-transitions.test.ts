import { describe, expect, test } from "bun:test";
import * as achievement from "pixelfx/fx/ui/achievement";
import * as comboCounter from "pixelfx/fx/ui/combo-counter";
import * as countdown from "pixelfx/fx/ui/countdown";
import * as crtOff from "pixelfx/fx/transitions/crt-off";
import * as glitchWipe from "pixelfx/fx/transitions/glitch-wipe";
import * as diamondWipe from "pixelfx/fx/transitions/diamond-wipe";
import * as fireflies from "pixelfx/fx/weather/fireflies";
import * as clouds from "pixelfx/fx/weather/clouds";
import { TRIAL_RAMP } from "../trial-ramp.js";
import { createTrialPlayer } from "../create-trial-player.js";

// Independent source of truth: exploration notes meta table, re-verified
// against installed pixelfx@0.3.1#5294518 src/fx/** meta blocks.
const EXPECTED = [
  { id: "ui/achievement", mod: achievement, name: "Achievement", size: [220, 72], origin: [110, 36], duration: 2.4, loop: false, fps: 30, kind: "create" },
  { id: "ui/combo-counter", mod: comboCounter, name: "Combo counter", size: [208, 100], origin: [104, 50], duration: 1.45, loop: false, fps: 30, kind: "create" },
  { id: "ui/countdown", mod: countdown, name: "Countdown", size: [152, 136], origin: [76, 68], duration: 3.1, loop: false, fps: 30, kind: "create" },
  { id: "transitions/crt-off", mod: crtOff, name: "CRT off", size: [320, 180], origin: [0, 0], duration: 2.0, loop: false, fps: 30, kind: "draw" },
  { id: "transitions/glitch-wipe", mod: glitchWipe, name: "Glitch wipe", size: [320, 180], origin: [0, 0], duration: 1.8, loop: false, fps: 30, kind: "draw" },
  { id: "transitions/diamond-wipe", mod: diamondWipe, name: "Diamond wipe", size: [320, 180], origin: [0, 0], duration: 2.0, loop: false, fps: 30, kind: "draw" },
  { id: "weather/fireflies", mod: fireflies, name: "Fireflies", size: [320, 180], origin: [160, 170], duration: 12, loop: true, fps: 30, kind: "draw" },
  { id: "weather/clouds", mod: clouds, name: "Clouds", size: [320, 180], origin: [160, 180], duration: 12, loop: true, fps: 30, kind: "draw" },
] as const;

const DT = 1 / 120; // 120 Hz stepping; createFx also substeps sims to >=120 Hz

function hexToRgb(hex: string): [number, number, number] {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
}
const RAMP_RGB = new Set(TRIAL_RAMP.map((h) => hexToRgb(h).join(",")));

function analyze(mod: object, opts: object = {}) {
  const player = createTrialPlayer(mod, { seed: 1, ...opts });
  const out = new Uint8ClampedArray(player.w * player.h * 4);
  const steps = Math.ceil(mod.meta.duration * 120) + 2;
  let peakOpaque = 0;
  let sampledFrames = 0;
  const colors = new Set<string>();
  let rampHits = 0;
  for (let i = 0; i < steps; i++) {
    player.step(out, DT);
    let opaque = 0;
    for (let j = 3; j < out.length; j += 4) if (out[j] !== 0) opaque++;
    peakOpaque = Math.max(peakOpaque, opaque);
    if (i % 12 === 0) {
      sampledFrames++;
      for (let j = 0; j < out.length; j += 4) {
        if (out[j + 3] === 0) continue;
        const key = `${out[j]},${out[j + 1]},${out[j + 2]},${out[j + 3]}`;
        colors.add(key);
        if (RAMP_RGB.has(`${out[j]},${out[j + 1]},${out[j + 2]}`)) rampHits++;
      }
    }
  }
  return { player, steps, peakOpaque, sampledFrames, colors, rampHits };
}

describe("trial ramp", () => {
  test("is an 8-step dark-to-bright ramp of valid hexes", () => {
    expect(TRIAL_RAMP).toHaveLength(8);
    for (const h of TRIAL_RAMP) expect(h).toMatch(/^#[0-9a-f]{6}$/);
    const lum = (h: string) => {
      const [r, g, b] = hexToRgb(h);
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    for (let i = 1; i < TRIAL_RAMP.length; i++) expect(lum(TRIAL_RAMP[i]!)).toBeGreaterThanOrEqual(lum(TRIAL_RAMP[i - 1]!));
  });
});

describe("candidate meta matches exploration table", () => {
  for (const e of EXPECTED) {
    test(`${e.id}: size/origin/duration/loop/fps/name/kind, no actor`, () => {
      expect(e.mod.meta.name).toBe(e.name);
      expect(e.mod.meta.size).toEqual(e.size);
      expect(e.mod.meta.origin).toEqual(e.origin);
      expect(e.mod.meta.duration).toBe(e.duration);
      expect(e.mod.meta.loop).toBe(e.loop);
      expect(e.mod.meta.fps).toBe(e.fps);
      expect(e.mod.meta.actor).toBeUndefined();
      if (e.kind === "create") {
        expect(typeof (e.mod as { create?: unknown }).create).toBe("function");
      } else {
        expect(typeof (e.mod as { draw?: unknown }).draw).toBe("function");
        expect((e.mod as { create?: unknown }).create).toBeUndefined();
      }
      // palette option exists on every candidate (recolor seam)
      expect(Array.isArray(e.mod.meta.options?.palette)).toBe(true);
    });
  }
});

describe("each effect runs its full duration at 120 Hz, recolored", () => {
  for (const e of EXPECTED) {
    test(`${e.id}: non-transparent frames, advances, completes / loops`, () => {
      const { player, steps, peakOpaque, sampledFrames } = analyze(e.mod, { palette: TRIAL_RAMP });
      expect(peakOpaque).toBeGreaterThan(0);
      expect(sampledFrames).toBeGreaterThan(0);
      expect(player.fx.t).toBeGreaterThanOrEqual(e.duration);
      expect(steps).toBe(Math.ceil(e.duration * 120) + 2);
      if (e.loop) {
        expect(player.done()).toBe(false); // loop: draw wraps via t % duration
      } else {
        expect(player.done()).toBe(true);
      }
    });

    test(`${e.id}: trial palette is applied (options resampled, pixels differ, ramp RGB appears)`, () => {
      const trial = analyze(e.mod, { palette: TRIAL_RAMP });
      const stock = analyze(e.mod, { palette: null }); // omit palette -> stock default
      const def = e.mod.meta.options.palette as string[];
      // resolveOptions fits trial ramp to the effect's default length
      expect(trial.player.fx.options.palette).toHaveLength(def.length);
      expect(trial.player.fx.options.palette).not.toEqual(def);
      // pixel evidence: sampled color sets differ and trial run uses exact ramp RGB
      expect(trial.colors.size).toBeGreaterThan(0);
      expect([...trial.colors].some((c) => !stock.colors.has(c))).toBe(true);
      expect([...stock.colors].some((c) => !trial.colors.has(c))).toBe(true);
      expect(trial.rampHits).toBeGreaterThan(0);
    });
  }
});
