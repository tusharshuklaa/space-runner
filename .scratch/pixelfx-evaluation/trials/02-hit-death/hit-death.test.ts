import { describe, expect, test } from "bun:test";
import { actTiming, fit, toHex } from "pixelfx";
import { GAME_RAMP } from "./palette.js";
import { EFFECTS } from "./effects.js";
import { createPlayer } from "./player.js";

// Seam: real pixelfx createFx/draw/composite, stepped explicitly at 120 Hz.
// Expected meta/act values come from exploration notes + installed source,
// not from the implementation under test.

const EXPECTED: Record<string, { size: number[]; origin: number[]; duration: number; loop: boolean; actor?: number; windup?: number; freeze?: number }> = {
  "impacts/hit-flash": { size: [80, 64], origin: [40, 54], duration: 0.5, loop: false, actor: 2, windup: 0.26, freeze: 0.07 },
  "impacts/blunt-hit": { size: [128, 88], origin: [64, 72], duration: 0.9, loop: false },
  "impacts/heavy-landing": { size: [176, 80], origin: [88, 60], duration: 1.6, loop: false, actor: 2, windup: 0.26, freeze: 0.13 },
  "spawn/disintegrate": { size: [176, 100], origin: [48, 86], duration: 3.4, loop: false, actor: 2, windup: 0.2 },
  "spawn/poof": { size: [112, 92], origin: [56, 80], duration: 1.6, loop: false },
  "spawn/dissolve-burn": { size: [96, 112], origin: [48, 100], duration: 3.6, loop: false, actor: 2, windup: 0.16 },
};

// Direct C[] palette use (exact trial hex lands in output). blunt-hit /
// heavy-landing only feed palette through mix() with warm/stone/dust
// defaults, so exact-hex is not guaranteed for them (source-verified).
const EXACT_HEX_IDS = new Set(["impacts/hit-flash", "spawn/disintegrate", "spawn/poof", "spawn/dissolve-burn"]);

function nonTransparent(out: Uint8ClampedArray): number {
  let n = 0;
  for (let i = 3; i < out.length; i += 4) if (out[i] !== 0) n++;
  return n;
}

function runFull(mod: (typeof EFFECTS)[number]["mod"], palette: string[] | null) {
  const player = createPlayer(mod, { seed: 1, palette });
  const out = new Uint8ClampedArray(player.w * player.h * 4);
  const steps = Math.round(mod.meta.duration * 120) + 2; // +2: float accumulation, done() is t >= duration
  let framesWithPx = 0;
  let maxNonTransparent = 0;
  let changedFrames = 0;
  const colors = new Map<string, number>();
  let prev: Uint8ClampedArray | null = null;
  for (let i = 0; i < steps; i++) {
    player.step(out, 1 / 120);
    const n = nonTransparent(out);
    if (n > 0) framesWithPx++;
    maxNonTransparent = Math.max(maxNonTransparent, n);
    if (prev && [...out].some((v, j) => v !== prev[j])) changedFrames++;
    prev = new Uint8ClampedArray(out);
    for (let j = 0; j < out.length; j += 4)
      if (out[j + 3] > 0) {
        const key = `${out[j]},${out[j + 1]},${out[j + 2]}`;
        colors.set(key, (colors.get(key) ?? 0) + 1);
      }
  }
  return { player, steps, framesWithPx, maxNonTransparent, changedFrames, colors };
}

describe("trial palette (no ramp defined in repo — see evidence)", () => {
  test("is an 8-step dark-to-bright hex ramp", () => {
    expect(GAME_RAMP).toHaveLength(8);
    for (const c of GAME_RAMP) expect(c).toMatch(/^#[0-9a-f]{6}$/i);
    const lum = (h: string) => 0.2126 * parseInt(h.slice(1, 3), 16) + 0.7152 * parseInt(h.slice(3, 5), 16) + 0.0722 * parseInt(h.slice(5, 7), 16);
    for (let i = 1; i < GAME_RAMP.length; i++) expect(lum(GAME_RAMP[i])).toBeGreaterThan(lum(GAME_RAMP[i - 1]));
  });
});

describe("effect meta + act timing match exploration table", () => {
  test.each(EFFECTS.map((e) => [e.id, e]))("%s", (_id, { mod }) => {
    const exp = EXPECTED[mod.meta.name ? _id : _id];
    expect(exp).toBeDefined();
    expect(mod.meta.size).toEqual(exp.size);
    expect(mod.meta.origin).toEqual(exp.origin);
    expect(mod.meta.duration).toBe(exp.duration);
    expect(mod.meta.fps).toBe(30);
    expect(mod.meta.loop).toBe(exp.loop);
    expect(mod.meta.actor).toBe(exp.actor);
    const act = actTiming(mod);
    if (exp.actor === undefined) {
      expect(act).toBeNull();
    } else {
      expect(act?.windup).toBe(exp.windup);
      if (exp.freeze !== undefined) expect(act?.hits[0]?.freeze).toBe(exp.freeze);
    }
  });
});

describe.each(EFFECTS.map((e) => [e.id, e]))("%s", (_id, { mod }) => {
  test("runs full duration at 120 Hz and produces pixels", () => {
    const { player, steps, framesWithPx, maxNonTransparent, changedFrames } = runFull(mod, GAME_RAMP);
    expect(player.done()).toBe(true);
    expect(player.fx.t).toBeGreaterThanOrEqual(mod.meta.duration);
    expect(maxNonTransparent).toBeGreaterThan(0);
    expect(framesWithPx).toBeGreaterThanOrEqual(Math.floor(steps * 0.5));
    expect(changedFrames).toBeGreaterThan(0);
  });

  test("palette option is resampled to the effect's default length", () => {
    const player = createPlayer(mod, { seed: 1, palette: GAME_RAMP });
    const expected = fit(GAME_RAMP, mod.meta.options.palette.length).map(toHex);
    expect(player.fx.options.palette).toEqual(expected);
    expect(player.fx.options.palette).not.toEqual(mod.meta.options.palette);
  });

  test("recolored pixel set differs from default (same seed)", () => {
    const recolored = runFull(mod, GAME_RAMP);
    const fallback = runFull(mod, null);
    let diff = 0;
    for (const k of recolored.colors.keys()) if (!fallback.colors.has(k)) diff++;
    for (const k of fallback.colors.keys()) if (!recolored.colors.has(k)) diff++;
    expect(diff).toBeGreaterThan(10);
  });

  if (EXACT_HEX_IDS.has(_id)) {
    test("trial ramp hex appears verbatim in recolored output", () => {
      const { colors } = runFull(mod, GAME_RAMP);
      const nonWhite = GAME_RAMP.filter((c) => c.toLowerCase() !== "#ffffff");
      const hits = nonWhite.reduce((sum, c) => {
        const key = `${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)}`;
        return sum + (colors.get(key) ?? 0);
      }, 0);
      expect(hits).toBeGreaterThan(0);
    });
  }
});