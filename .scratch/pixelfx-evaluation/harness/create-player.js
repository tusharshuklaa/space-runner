import { clearFrame, composite, createFrame, createFx } from "pixelfx";

// One unmodified effect, played through the real pixelfx frame API.
// Shared by the canvas-2D page (index.html) and the headless smoke test.
export function createPlayer(mod, { seed = 1 } = {}) {
  const [w, h] = mod.meta.size;
  const frame = createFrame(w, h);
  const fx = createFx(mod, {
    x: mod.meta.origin[0],
    y: mod.meta.origin[1],
    seed,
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
