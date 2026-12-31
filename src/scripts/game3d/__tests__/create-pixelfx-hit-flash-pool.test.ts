import { describe, expect, test } from "bun:test";
import * as hitFlash from "pixelfx/fx/impacts/hit-flash";
import { type CanvasTexture, NearestFilter, Scene, type Sprite, SRGBColorSpace } from "three";
import createPixelfxHitFlashPool from "../create-pixelfx-hit-flash-pool";

const PALETTE = [
  "#07060f",
  "#1a1238",
  "#32246a",
  "#b04858",
  "#2f86c9",
  "#ffa765",
  "#ffe684",
  "#fff8e8",
];
const PALETTE_SET = new Set(PALETTE);

const toHex = (r: number, g: number, b: number) =>
  `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;

interface RecordedCanvas {
  width: number;
  height: number;
  uploads: Uint8ClampedArray[];
  getContext: (id: string) => {
    putImageData: (imageData: { data: Uint8ClampedArray }) => void;
    createImageData: (
      w: number,
      h: number,
    ) => {
      data: Uint8ClampedArray;
      width: number;
      height: number;
    };
    drawImage: () => void;
    getImageData: () => { data: Uint8ClampedArray; width: number; height: number };
    clearRect: () => void;
  } | null;
}

const makeDebrisPixels = () => {
  const data = new Uint8ClampedArray(16 * 16 * 4);
  // Simple centered 8x8 disc using contract debris (#ffa765) and outline (#07060f).
  for (let y = 4; y < 12; y++) {
    for (let x = 4; x < 12; x++) {
      const i = (y * 16 + x) * 4;
      const isEdge = x === 4 || x === 11 || y === 4 || y === 11;
      if (isEdge) {
        data[i] = 0x07;
        data[i + 1] = 0x06;
        data[i + 2] = 0x0f;
      } else {
        data[i] = 0xff;
        data[i + 1] = 0xa7;
        data[i + 2] = 0x65;
      }
      data[i + 3] = 255;
    }
  }
  return data;
};

const makeHarness = (
  options: { poolSize?: number; nullContext?: boolean; debrisPixels?: Uint8ClampedArray } = {},
) => {
  const canvases: RecordedCanvas[] = [];
  const debrisPixels = options.debrisPixels ?? makeDebrisPixels();
  const createCanvas = (w: number, h: number): RecordedCanvas => {
    const canvas: RecordedCanvas = {
      width: w,
      height: h,
      uploads: [],
      getContext: (id: string) => {
        if (id !== "2d" || options.nullContext) return null;
        return {
          createImageData: (iw: number, ih: number) => ({
            data: new Uint8ClampedArray(iw * ih * 4),
            width: iw,
            height: ih,
          }),
          putImageData: (imageData) => {
            canvas.uploads.push(new Uint8ClampedArray(imageData.data));
          },
          drawImage: () => {},
          getImageData: () => ({
            data: new Uint8ClampedArray(debrisPixels),
            width: 16,
            height: 16,
          }),
          clearRect: () => {},
        };
      },
    };
    canvases.push(canvas);
    return canvas;
  };
  const scene = new Scene();
  const pool = createPixelfxHitFlashPool(scene, {
    poolSize: options.poolSize,
    createCanvas: createCanvas as unknown as (w: number, h: number) => HTMLCanvasElement,
  });
  const sprites = () => scene.children as Sprite[];
  return { scene, pool, canvases, sprites };
};

const baseEvent = {
  id: 1,
  x: 1,
  y: 2,
  z: 3,
  frame: 0,
  scale: 1.8,
  reducedMotion: false,
  texture: { image: { width: 64, height: 16, complete: true, naturalWidth: 64 } } as never,
};

const collectOpaqueHexes = (rgba: Uint8ClampedArray) => {
  const hexes = new Set<string>();
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] === 0) continue;
    hexes.add(toHex(rgba[i], rgba[i + 1], rgba[i + 2]));
  }
  return hexes;
};

describe("createPixelfxHitFlashPool", () => {
  test("confirms hit-flash has no secondary ramp options and renders frame 0 strictly in the 8-stop palette on a nearest-filtered CanvasTexture sprite", () => {
    const optionKeys = Object.keys(hitFlash.meta.options).sort();
    expect(optionKeys).toEqual(["lines", "palette", "seed", "side"]);

    const { pool, canvases, sprites } = makeHarness({ poolSize: 2 });
    expect(sprites()).toHaveLength(2);
    expect(sprites().every((s) => !s.visible)).toBe(true);

    const handled = pool.trigger(baseEvent);
    expect(handled).toBe(true);

    const sprite = sprites()[0];
    expect(sprite.visible).toBe(true);
    expect(sprite.renderOrder).toBe(1);
    expect(sprite.position.x).toBe(1);
    expect(sprite.position.y).toBe(2);
    expect(sprite.position.z).toBe(3);
    expect(sprite.scale.x).toBeCloseTo(1.8 * (80 / 16), 6);
    expect(sprite.scale.y).toBeCloseTo(1.8 * (64 / 16), 6);
    expect(sprite.center.x).toBe(0.5);
    expect(sprite.center.y).toBeCloseTo(30 / 64, 6);

    const tex = sprite.material.map as CanvasTexture;
    expect(tex.magFilter).toBe(NearestFilter);
    expect(tex.minFilter).toBe(NearestFilter);
    expect(tex.generateMipmaps).toBe(false);
    expect(tex.colorSpace).toBe(SRGBColorSpace);
    expect(tex.version).toBeGreaterThanOrEqual(1);

    const frame0 = canvases[0].uploads[0];
    expect(frame0).toBeDefined();
    const colors = collectOpaqueHexes(frame0);
    expect(colors.size).toBeGreaterThan(0);
    for (const color of colors) {
      expect(PALETTE_SET.has(color)).toBe(true);
    }

    // Center pixel of the 8x8 Debris disc (canvas 40, 34) must be inked (#fff8e8 flash), not transparent.
    const centerIdx = (34 * 80 + 40) * 4;
    expect(frame0[centerIdx + 3]).toBe(255);
    expect(toHex(frame0[centerIdx], frame0[centerIdx + 1], frame0[centerIdx + 2])).toBe("#fff8e8");

    pool.dispose();
  });

  test("steps strictly in whole 1/meta.fps ticks, caps accumulator at 0.1s, keeps all frames in palette, and hides at done()", () => {
    const { pool, canvases, sprites } = makeHarness({ poolSize: 1 });
    pool.trigger(baseEvent);
    const sprite = sprites()[0];
    const tex = sprite.material.map as CanvasTexture;
    const v0 = tex.version;
    expect(canvases[0].uploads).toHaveLength(1);

    // Sub-tick deltas accumulate without stepping or uploading.
    pool.update(15);
    pool.update(15);
    expect(canvases[0].uploads).toHaveLength(1);
    expect(tex.version).toBe(v0);

    // Crossing 1/30s (~33.33ms) steps exactly once and uploads once.
    pool.update(5);
    expect(canvases[0].uploads).toHaveLength(2);
    expect(tex.version).toBe(v0 + 1);
    expect(sprite.visible).toBe(true);

    // A huge 2000ms hitch is capped to 0.1s (3 whole ticks), so effect stays active (0.133s < 0.5s).
    pool.update(2000);
    expect(canvases[0].uploads).toHaveLength(3);
    expect(sprite.visible).toBe(true);

    // Advance remaining frames until done() (0.5s total) and verify every frame stays strictly in palette.
    for (let i = 0; i < 15; i++) {
      pool.update(1000 / hitFlash.meta.fps);
    }
    expect(sprite.visible).toBe(false);
    for (const frame of canvases[0].uploads) {
      for (const color of collectOpaqueHexes(frame)) {
        expect(PALETTE_SET.has(color)).toBe(true);
      }
    }

    pool.dispose();
  });

  test("reuses pool slots on overflow and resets cleanly on clear()", () => {
    const { pool, sprites } = makeHarness({ poolSize: 2 });
    expect(pool.trigger({ ...baseEvent, id: 1, x: 1 })).toBe(true);
    expect(pool.trigger({ ...baseEvent, id: 2, x: 2 })).toBe(true);
    expect(pool.trigger({ ...baseEvent, id: 3, x: 3 })).toBe(true);

    expect(sprites()).toHaveLength(2);
    expect(sprites()[0].position.x).toBe(3);
    expect(sprites()[1].position.x).toBe(2);

    pool.clear();
    expect(sprites().every((s) => !s.visible)).toBe(true);
    pool.update(100);
    expect(sprites().every((s) => !s.visible)).toBe(true);

    // After clear, next trigger restarts cleanly from slot 0.
    expect(pool.trigger({ ...baseEvent, id: 4, x: 9 })).toBe(true);
    expect(sprites()[0].visible).toBe(true);
    expect(sprites()[0].position.x).toBe(9);

    pool.dispose();
    expect(sprites()).toHaveLength(0);
  });

  test("returns false cleanly on reducedMotion, null 2D context, or unloaded debris texture so Ticket 03 fallback runs", () => {
    const normal = makeHarness({ poolSize: 2 });
    expect(normal.pool.trigger({ ...baseEvent, reducedMotion: true })).toBe(false);
    expect(normal.sprites().every((s) => !s.visible)).toBe(true);
    expect(
      normal.pool.trigger({
        ...baseEvent,
        texture: { image: { complete: false, naturalWidth: 0 } } as never,
      }),
    ).toBe(false);
    normal.pool.dispose();

    const broken = makeHarness({ poolSize: 2, nullContext: true });
    expect(broken.sprites()).toHaveLength(0);
    expect(broken.pool.trigger(baseEvent)).toBe(false);
    broken.pool.dispose();
  });
});
