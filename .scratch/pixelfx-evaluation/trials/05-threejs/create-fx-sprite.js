import * as THREE from "three";
import { clearFrame, composite, createFrame, createFx } from "pixelfx";

// pixelfx effect -> one THREE.CanvasTexture on a Sprite.
// Sprite over Plane+MeshBasicMaterial: camera-facing billboard, no geometry,
// facing math, or lighting; effect frames are transparent overlays.
// Nearest filtering + no mipmaps keep pixels hard (ADR-0002). mipmaps are
// only required for non-power-of-two textures anyway, but nearest minFilter
// is the pixelated look itself, so set both unconditionally.
// Sync: pixelfx ticks at meta.fps (30); createFx.update substeps the
// simulation at 120 Hz internally, so one advance() step per 1/fps tick
// keeps the texture upload in sync with the effect animation.
export function createFxSprite(mod, { canvas, ctx, seed = 1, scale = 4 } = {}) {
  if (!canvas || !ctx) throw new Error("createFxSprite requires canvas and ctx");
  const [w, h] = mod.meta.size;
  const frame = createFrame(w, h);
  const image = { data: new Uint8ClampedArray(w * h * 4), width: w, height: h };
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: texture, transparent: true }),
  );
  sprite.scale.set(w * scale, h * scale, 1);
  let fx = createFx(mod, { x: mod.meta.origin[0], y: mod.meta.origin[1], seed });
  let acc = 0;
  const step = 1 / (mod.meta.fps || 30);
  return {
    meta: mod.meta,
    get fx() {
      return fx;
    },
    w,
    h,
    sprite,
    texture,
    advance(deltaSeconds) {
      acc = Math.min(acc + Math.max(0, deltaSeconds), 0.1);
      let steps = 0;
      while (acc >= step && !fx.done()) {
        fx.update(step);
        clearFrame(frame);
        fx.draw(frame, "back");
        fx.draw(frame, "front");
        composite(frame, image.data, null, 1);
        ctx.putImageData(image, 0, 0);
        texture.needsUpdate = true;
        acc -= step;
        steps++;
      }
      if (fx.done()) acc = 0;
      return steps;
    },
    done() {
      return fx.done();
    },
    restart() {
      fx = createFx(mod, { x: mod.meta.origin[0], y: mod.meta.origin[1], seed });
      acc = 0;
    },
  };
}
