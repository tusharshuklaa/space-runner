import { describe, expect, test } from "bun:test";
import * as THREE from "three";
import * as hitFlash from "pixelfx/fx/impacts/hit-flash";
import { createFxSprite } from "../create-fx-sprite.js";

function makeStubCanvas(w: number, h: number) {
  const puts: unknown[] = [];
  const ctx = {
    putImageData: (image: unknown) => {
      puts.push(image);
    },
  };
  const canvas = {
    width: w,
    height: h,
    getContext: () => ctx,
  };
  return { canvas, ctx, puts };
}

function makePlayer() {
  const { canvas, ctx, puts } = makeStubCanvas(80, 64);
  const player = createFxSprite(hitFlash, { canvas, ctx, seed: 1 });
  return { player, puts };
}

function nonTransparent(data: Uint8ClampedArray): number {
  let n = 0;
  for (let i = 3; i < data.length; i += 4) if (data[i] !== 0) n++;
  return n;
}

describe("fx-sprite (impacts/hit-flash, real three + pixelfx, no WebGL)", () => {
  test("texture is nearest-filtered, no mipmaps, bound to the given canvas", () => {
    const { canvas, ctx } = makeStubCanvas(80, 64);
    const player = createFxSprite(hitFlash, { canvas, ctx, seed: 1 });
    expect(player.texture.isCanvasTexture).toBe(true);
    expect(player.texture.image).toBe(canvas);
    expect(player.texture.magFilter).toBe(THREE.NearestFilter);
    expect(player.texture.minFilter).toBe(THREE.NearestFilter);
    expect(player.texture.generateMipmaps).toBe(false);
    expect(player.texture.flipY).toBe(true);
    expect(player.w).toBe(80);
    expect(player.h).toBe(64);
  });

  test("sprite uses the texture and is scaled by the pixel scale", () => {
    const { player } = makePlayer();
    expect(player.sprite.isSprite).toBe(true);
    expect(player.sprite.material.map).toBe(player.texture);
    expect(player.sprite.material.transparent).toBe(true);
    expect(player.sprite.scale.x).toBe(80 * 4);
    expect(player.sprite.scale.y).toBe(64 * 4);
    expect(player.sprite.scale.z).toBe(1);
  });

  test("advance steps at meta.fps, pushes a frame, and flags the texture", () => {
    const { player, puts } = makePlayer();
    const versionBefore = player.texture.version;
    const steps = player.advance(1 / hitFlash.meta.fps);
    expect(steps).toBe(1);
    expect(player.fx.t).toBeCloseTo(1 / 30, 10);
    expect(puts).toHaveLength(1);
    const image = puts[0] as { data: Uint8ClampedArray; width: number; height: number };
    expect(image.width).toBe(80);
    expect(image.height).toBe(64);
    expect(nonTransparent(image.data)).toBeGreaterThan(0);
    expect(player.texture.version).toBeGreaterThan(versionBefore);
  });

  test("sub-step delta does nothing: no frame, no needsUpdate bump", () => {
    const { player, puts } = makePlayer();
    const versionBefore = player.texture.version;
    expect(player.advance(1 / 60)).toBe(0);
    expect(player.fx.t).toBe(0);
    expect(puts).toHaveLength(0);
    expect(player.texture.version).toBe(versionBefore);
    // accumulator keeps the half-step: a second half-step completes one tick
    expect(player.advance(1 / 60)).toBe(1);
    expect(player.fx.t).toBeCloseTo(1 / 30, 10);
    expect(puts).toHaveLength(1);
  });

  test("large delta catches up in whole meta.fps steps only", () => {
    const { player, puts } = makePlayer();
    expect(player.advance(0.1)).toBe(3);
    expect(puts).toHaveLength(3);
    expect(player.fx.t).toBeCloseTo(0.1, 10);
  });

  test("finishes after duration and restart replays from t=0", () => {
    const { player } = makePlayer();
    while (!player.done()) player.advance(1 / 30);
    expect(player.done()).toBe(true);
    player.restart();
    expect(player.done()).toBe(false);
    expect(player.fx.t).toBe(0);
    expect(player.advance(1 / 30)).toBe(1);
  });
});
