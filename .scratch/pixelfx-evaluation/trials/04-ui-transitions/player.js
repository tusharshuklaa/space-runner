import { clearFrame, composite, createFrame, createFx } from "pixelfx";
import { TRIAL_RAMP } from "./palette.js";

// Same frame calls as harness/frame.js, plus the trial palette. Pass
// palette: undefined via createFx defaults? Callers pass palette explicitly;
// omitting the key keeps the effect's stock palette.
export function createTrialPlayer(mod, { seed = 1, palette = TRIAL_RAMP } = {}) {
  const [w, h] = mod.meta.size;
  const frame = createFrame(w, h);
  const fx = createFx(mod, {
    x: mod.meta.origin[0],
    y: mod.meta.origin[1],
    seed,
    ...(palette ? { palette } : {}),
  });
  return {
    meta: mod.meta,
    fx,
    w,
    h,
    step(out, dt = 1 / (mod.meta.fps || 30)) {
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