declare module "pixelfx/core/fx" {
  export interface PixelFxFrame {
    w: number;
    h: number;
    ox: number;
    oy: number;
    color: Uint32Array;
    light: Uint32Array;
  }

  export interface PixelFxActorMask {
    w: number;
    h: number;
    data: Uint8Array;
  }

  export interface PixelFxActor {
    mask: PixelFxActorMask;
    pixels: Uint32Array;
    x: number;
    y: number;
    w: number;
    h: number;
    chest: readonly [number, number];
  }

  export interface PixelFxMeta {
    name: string;
    size: readonly [number, number];
    origin: readonly [number, number];
    duration: number;
    loop: boolean;
    fps: number;
    actor?: number;
    options: Record<string, unknown>;
  }

  export interface PixelFxModule {
    meta: PixelFxMeta;
    create?: (options: Record<string, unknown>) => unknown;
  }

  export interface PixelFxInstance {
    meta: PixelFxMeta;
    options: Record<string, unknown>;
    readonly t: number;
    update: (dt: number) => void;
    draw: (frame: PixelFxFrame, layer?: "back" | "front") => void;
    stop: () => void;
    done: () => boolean;
  }

  export function createFrame(w: number, h: number, ox?: number, oy?: number): PixelFxFrame;
  export function clearFrame(frame: PixelFxFrame): PixelFxFrame;
  export function createFx(mod: PixelFxModule, options?: Record<string, unknown>): PixelFxInstance;
  export function composite(
    frame: PixelFxFrame,
    out: Uint8ClampedArray,
    bg?: number | Uint32Array | null,
    lightK?: number,
  ): Uint8ClampedArray;
}

declare module "pixelfx/fx/impacts/hit-flash" {
  import type { PixelFxMeta } from "pixelfx/core/fx";

  export const meta: PixelFxMeta & {
    options: {
      palette: string[];
      lines: number;
      side: number;
      seed: number;
    };
  };
  export function create(options: Record<string, unknown>): {
    update: (dt: number) => void;
    draw: (painter: unknown) => void;
  };
}
