import { clearFrame, composite, createFrame, createFx } from "pixelfx";

// Same shape as harness/create-player.js, plus palette + explicit 120 Hz step.
// createFx supplies the stock-actor mask for actor effects internally;
// draw("back"/"front") alone draws no dummy — the game would draw the
// Ship between the two layers.
export function createPlayer(mod, { seed = 1, palette = null, dt = 1 / 120 } = {}) {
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
    step(out, stepDt = dt) {
      fx.update(stepDt);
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
