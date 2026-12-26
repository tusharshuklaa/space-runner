import { describe, expect, test } from "bun:test";
import * as hitFlash from "pixelfx/fx/impacts/hit-flash";
import { createPlayer } from "../create-player.js";

function nonTransparent(out: Uint8ClampedArray): number {
  let n = 0;
  for (let i = 3; i < out.length; i += 4) if (out[i] !== 0) n++;
  return n;
}

describe("pixelfx harness smoke (impacts/hit-flash, unmodified)", () => {
  test("uses the verified effect metadata", () => {
    expect(hitFlash.meta.size).toEqual([80, 64]);
    expect(hitFlash.meta.origin).toEqual([40, 54]);
    expect(hitFlash.meta.duration).toBe(0.5);
    expect(hitFlash.meta.fps).toBe(30);
    expect(hitFlash.meta.loop).toBe(false);
  });

  test("frames have non-transparent pixels and advance over time", () => {
    const player = createPlayer(hitFlash, { seed: 1 });
    const out = new Uint8ClampedArray(player.w * player.h * 4);
    const first = player.step(out);
    expect(nonTransparent(first)).toBeGreaterThan(0);

    const firstCopy = new Uint8ClampedArray(first);
    const tBefore = player.fx.t;
    player.step(out);
    expect(player.fx.t).toBeGreaterThan(tBefore);
    expect([...out].some((v, i) => v !== firstCopy[i])).toBe(true);
  });

  test("finishes after its duration", () => {
    const player = createPlayer(hitFlash, { seed: 1 });
    const out = new Uint8ClampedArray(player.w * player.h * 4);
    const steps = Math.ceil(hitFlash.meta.duration * hitFlash.meta.fps) + 2;
    for (let i = 0; i < steps; i++) player.step(out);
    expect(player.done()).toBe(true);
  });
});
