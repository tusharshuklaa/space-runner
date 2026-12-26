import { clearFrame, composite, createFrame, createFx } from "pixelfx";

export function createMeasurementPlayer(mod, options) {
  const [w, h] = mod.meta.size;
  const frame = createFrame(w, h);
  const fx = createFx(mod, { x: mod.meta.origin[0], y: mod.meta.origin[1], seed: 1, ...options });
  return {
    w,
    h,
    fx,
    step(out, dt) {
      fx.update(dt);
      clearFrame(frame);
      fx.draw(frame, "back");
      fx.draw(frame, "front");
      composite(frame, out, null, 1);
    },
  };
}
