import {
  clearFrame,
  composite,
  createFrame,
  createFx,
  type PixelFxActor,
  type PixelFxFrame,
  type PixelFxInstance,
} from "pixelfx/core/fx";
import * as hitFlash from "pixelfx/fx/impacts/hit-flash";
import { CanvasTexture, type Scene, Sprite, SpriteMaterial } from "three";
import configurePixelTexture from "./configure-pixel-texture";
import type { DebrisHitFlashEvent } from "./create-debris-hit-flash";

interface PixelfxHitFlashPoolOptions {
  poolSize?: number;
  createCanvas?: (width: number, height: number) => HTMLCanvasElement;
}

interface PixelfxHitFlashPool {
  trigger: (event: DebrisHitFlashEvent) => boolean;
  update: (dtMs: number) => void;
  clear: () => void;
  dispose: () => void;
}

const [FX_W, FX_H] = hitFlash.meta.size;
const [ORIGIN_X, ORIGIN_Y] = hitFlash.meta.origin;
const TICK_SECONDS = 1 / hitFlash.meta.fps;
const MAX_ACCUMULATOR_SECONDS = 0.1;
const DEBRIS_SIZE = 16;
const DEBRIS_FRAMES = 4;
// Pin the 16x16 Debris center inside the 80x64 canvas with room for upper hit lines.
const ACTOR_CENTER_LOCAL_Y = -20;
const ACTOR_LOCAL_X = -DEBRIS_SIZE / 2;
const ACTOR_LOCAL_Y = ACTOR_CENTER_LOCAL_Y - DEBRIS_SIZE / 2;
const ACTOR_CANVAS_X = ORIGIN_X + ACTOR_LOCAL_X;
const ACTOR_CANVAS_Y = ORIGIN_Y + ACTOR_LOCAL_Y;
const SPRITE_CENTER_Y = (FX_H - (ORIGIN_Y + ACTOR_CENTER_LOCAL_Y)) / FX_H;
const FLASH_HOLD_SECONDS = 0.07;

// Exact 8-stop palette ramp from asset-contract.md (dark -> bright).
const PIXEL_PALETTE = [
  "#07060f",
  "#1a1238",
  "#32246a",
  "#b04858",
  "#2f86c9",
  "#ffa765",
  "#ffe684",
  "#fff8e8",
] as const;

const PALETTE_RGB: readonly (readonly [number, number, number])[] = PIXEL_PALETTE.map((hex) => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
]);

const defaultCreateCanvas = (width: number, height: number): HTMLCanvasElement => {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
};

// Snap composited pixels (including hit-flash's hardcoded WHITE/mix/glow) back to the 8-stop ramp.
const quantizeToPalette = (rgba: Uint8ClampedArray) => {
  for (let i = 0; i < rgba.length; i += 4) {
    if (rgba[i + 3] === 0) continue;
    const r = rgba[i];
    const g = rgba[i + 1];
    const b = rgba[i + 2];
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let j = 0; j < PALETTE_RGB.length; j++) {
      const [pr, pg, pb] = PALETTE_RGB[j];
      const dr = r - pr;
      const dg = g - pg;
      const db = b - pb;
      const dist = dr * dr + dg * dg + db * db;
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = j;
      }
    }
    const [pr, pg, pb] = PALETTE_RGB[bestIdx];
    rgba[i] = pr;
    rgba[i + 1] = pg;
    rgba[i + 2] = pb;
  }
};

const blitDebris = (frame: PixelFxFrame, pixels: Uint32Array) => {
  const { w, h, color } = frame;
  for (let my = 0; my < DEBRIS_SIZE; my++) {
    const dy = ACTOR_CANVAS_Y + my;
    if (dy < 0 || dy >= h) continue;
    for (let mx = 0; mx < DEBRIS_SIZE; mx++) {
      const dx = ACTOR_CANVAS_X + mx;
      if (dx < 0 || dx >= w) continue;
      const px = pixels[my * DEBRIS_SIZE + mx];
      if (px !== 0) {
        color[dy * w + dx] = px;
      }
    }
  }
};

interface FlashSlot {
  sprite: Sprite;
  material: SpriteMaterial;
  texture: CanvasTexture;
  ctx: CanvasRenderingContext2D;
  imageData: ImageData;
  frame: PixelFxFrame;
  fx: PixelFxInstance | null;
  actorPixels: Uint32Array | null;
  accumulator: number;
  active: boolean;
}

const renderSlot = (slot: FlashSlot) => {
  const { fx, frame, imageData, ctx, texture, actorPixels } = slot;
  if (!fx) return;
  clearFrame(frame);
  fx.draw(frame, "back");
  if (actorPixels && fx.t < FLASH_HOLD_SECONDS) {
    blitDebris(frame, actorPixels);
  }
  fx.draw(frame, "front");
  composite(frame, imageData.data, null, 1);
  quantizeToPalette(imageData.data);
  ctx.putImageData(imageData, 0, 0);
  texture.needsUpdate = true;
};

const isImageReady = (image: unknown): image is CanvasImageSource => {
  if (!image || typeof image !== "object") return false;
  const img = image as { complete?: boolean; naturalWidth?: number; width?: number };
  if (typeof img.complete === "boolean" && !img.complete) return false;
  if (typeof img.naturalWidth === "number" && img.naturalWidth === 0) return false;
  if (typeof img.width === "number" && img.width === 0) return false;
  return true;
};

export default function createPixelfxHitFlashPool(
  scene: Scene,
  options: PixelfxHitFlashPoolOptions = {},
): PixelfxHitFlashPool {
  const poolSize = Math.max(1, options.poolSize ?? 6);
  const createCanvas = options.createCanvas ?? defaultCreateCanvas;

  const slots: FlashSlot[] = [];
  for (let i = 0; i < poolSize; i++) {
    const canvas = createCanvas(FX_W, FX_H);
    const ctx = canvas.getContext("2d");
    if (!ctx) continue;
    const texture = new CanvasTexture(canvas);
    configurePixelTexture(texture);
    const material = new SpriteMaterial({
      map: texture,
      transparent: true,
      depthWrite: false,
    });
    const sprite = new Sprite(material);
    sprite.center.set(0.5, SPRITE_CENTER_Y);
    // Render under disintegration (renderOrder 2) per motion-contract.md.
    sprite.renderOrder = 1;
    sprite.visible = false;
    scene.add(sprite);
    slots.push({
      sprite,
      material,
      texture,
      ctx,
      imageData: ctx.createImageData(FX_W, FX_H),
      frame: createFrame(FX_W, FX_H, 0, 0),
      fx: null,
      actorPixels: null,
      accumulator: 0,
      active: false,
    });
  }

  let scratchCanvas: HTMLCanvasElement | null = null;
  let scratchCtx: CanvasRenderingContext2D | null | undefined;
  let cachedImage: unknown = null;
  let cachedActors: (PixelFxActor | null)[] = [];

  const getDebrisActor = (image: unknown, frameIndex: number): PixelFxActor | null => {
    if (!isImageReady(image)) return null;
    if (image !== cachedImage) {
      cachedImage = image;
      cachedActors = [];
    }
    const idx = Math.abs(Math.floor(frameIndex)) % DEBRIS_FRAMES;
    const cached = cachedActors[idx];
    if (cached !== undefined) return cached;
    if (scratchCtx === undefined) {
      scratchCanvas = createCanvas(DEBRIS_SIZE, DEBRIS_SIZE);
      scratchCtx = scratchCanvas.getContext("2d");
    }
    if (!scratchCtx) {
      cachedActors[idx] = null;
      return null;
    }
    scratchCtx.clearRect(0, 0, DEBRIS_SIZE, DEBRIS_SIZE);
    scratchCtx.drawImage(
      image,
      idx * DEBRIS_SIZE,
      0,
      DEBRIS_SIZE,
      DEBRIS_SIZE,
      0,
      0,
      DEBRIS_SIZE,
      DEBRIS_SIZE,
    );
    const { data } = scratchCtx.getImageData(0, 0, DEBRIS_SIZE, DEBRIS_SIZE);
    const maskData = new Uint8Array(DEBRIS_SIZE * DEBRIS_SIZE);
    const pixels = new Uint32Array(DEBRIS_SIZE * DEBRIS_SIZE);
    let hasInk = false;
    for (let i = 0; i < maskData.length; i++) {
      const j = i * 4;
      const a = data[j + 3];
      if (a === 0) continue;
      maskData[i] = 1;
      pixels[i] =
        ((a & 255) << 24) | ((data[j + 2] & 255) << 16) | ((data[j + 1] & 255) << 8) | data[j];
      hasInk = true;
    }
    const actor: PixelFxActor | null = hasInk
      ? {
          mask: { w: DEBRIS_SIZE, h: DEBRIS_SIZE, data: maskData },
          pixels,
          x: ACTOR_LOCAL_X,
          y: ACTOR_LOCAL_Y,
          w: DEBRIS_SIZE,
          h: DEBRIS_SIZE,
          chest: [0, ACTOR_CENTER_LOCAL_Y],
        }
      : null;
    cachedActors[idx] = actor;
    return actor;
  };

  let cursor = 0;

  const trigger = (event: DebrisHitFlashEvent): boolean => {
    if (event.reducedMotion || slots.length === 0) return false;
    const actor = getDebrisActor(event.texture?.image, event.frame);
    if (!actor) return false;
    const slot = slots[cursor];
    cursor = (cursor + 1) % slots.length;
    slot.fx = createFx(hitFlash, {
      x: ORIGIN_X,
      y: ORIGIN_Y,
      palette: [...PIXEL_PALETTE],
      seed: event.id | 0 || 17,
      actor,
    });
    slot.actorPixels = actor.pixels;
    slot.accumulator = 0;
    slot.active = true;
    slot.sprite.position.set(event.x, event.y, event.z);
    slot.sprite.scale.set(
      event.scale * (FX_W / DEBRIS_SIZE),
      event.scale * (FX_H / DEBRIS_SIZE),
      1,
    );
    slot.sprite.visible = true;
    renderSlot(slot);
    return true;
  };

  const update = (dtMs: number) => {
    const dtSeconds = Math.max(0, dtMs) / 1000;
    if (dtSeconds === 0) return;
    for (const slot of slots) {
      if (!slot.active || !slot.fx) continue;
      slot.accumulator = Math.min(slot.accumulator + dtSeconds, MAX_ACCUMULATOR_SECONDS);
      let stepped = false;
      while (slot.accumulator + 1e-9 >= TICK_SECONDS) {
        slot.accumulator -= TICK_SECONDS;
        slot.fx.update(TICK_SECONDS);
        stepped = true;
        if (slot.fx.done()) {
          slot.active = false;
          slot.fx = null;
          slot.actorPixels = null;
          slot.accumulator = 0;
          slot.sprite.visible = false;
          stepped = false;
          break;
        }
      }
      if (stepped) renderSlot(slot);
    }
  };

  const clear = () => {
    for (const slot of slots) {
      slot.active = false;
      slot.fx = null;
      slot.actorPixels = null;
      slot.accumulator = 0;
      slot.sprite.visible = false;
    }
    cursor = 0;
  };

  const dispose = () => {
    for (const slot of slots) {
      scene.remove(slot.sprite);
      slot.texture.dispose();
      slot.material.dispose();
    }
    slots.length = 0;
    scratchCanvas = null;
    scratchCtx = null;
    cachedActors = [];
    cachedImage = null;
  };

  return { trigger, update, clear, dispose };
}
