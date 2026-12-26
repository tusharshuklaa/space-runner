import { clearFrame, composite, createFrame, createFx } from "pixelfx";
import { TRIAL_RAMP } from "./trial-ramp.js";

// Real pixelfx frame player, palette-recolored. Mirrors harness/create-player.js,
// defaulting to 120 Hz steps (fx.update substeps simulations to 120 Hz
// internally; the HTML page steps at meta.fps like the gallery).
export function createPlayer(mod, { seed = 1, palette = TRIAL_RAMP, ...extra } = {}) {
  const [w, h] = mod.meta.size;
  const frame = createFrame(w, h);
  const fx = createFx(mod, {
    x: mod.meta.origin[0],
    y: mod.meta.origin[1],
    seed,
    palette,
    ...extra,
  });
  return {
    meta: mod.meta,
    fx,
    w,
    h,
    step(out, dt = 1 / 120) {
      fx.update(dt);
      clearFrame(frame);
      fx.draw(frame, "back");
      fx.draw(frame, "front");
      composite(frame, out, null, 1);
      return out;
    },
    done() {
      return fx.done();
    },
  };
}
