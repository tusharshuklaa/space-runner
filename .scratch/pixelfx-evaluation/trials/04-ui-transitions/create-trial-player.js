import { clearFrame, composite, createFrame, createFx } from "pixelfx";
import { TRIAL_RAMP } from "./trial-ramp.js";

// Same frame calls as harness/create-player.js, plus the trial palette.
// Default param `palette = TRIAL_RAMP`: omitting `palette` (or passing
// `undefined`) selects the trial ramp. Passing `null` (falsy) omits
// the key via the spread, keeping the effect's stock palette.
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
