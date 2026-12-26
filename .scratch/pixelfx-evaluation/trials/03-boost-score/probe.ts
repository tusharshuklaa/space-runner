// Headless probe: coverage, frame cost, recolor distinctness. Not a test.
import { CANDIDATES } from "./candidates.js";
import { TRIAL_RAMP } from "./trial-ramp.js";
import { createPlayer } from "./create-player.js";

const ink = (out: Uint8ClampedArray) => {
  let n = 0;
  for (let i = 3; i < out.length; i += 4) if (out[i] !== 0) n++;
  return n;
};

for (const c of CANDIDATES) {
  const run = (palette: string[]) => {
    const p = createPlayer(c.mod, { seed: 1, palette, ...c.options });
    const out = new Uint8ClampedArray(p.w * p.h * 4);
    const steps = Math.ceil(c.mod.meta.duration * 120);
    let peak = 0, sum = 0, first = -1;
    const t0 = performance.now();
    for (let i = 0; i < steps; i++) {
      p.step(out, 1 / 120);
      const f = ink(out) / (p.w * p.h);
      sum += f;
      peak = Math.max(peak, f);
      if (f > 0 && first < 0) first = i;
    }
    return { peak, mean: sum / steps, first, ms: (performance.now() - t0) / steps, colors: new Set<string>() };
  };
  const recolored = run(TRIAL_RAMP);
  const fallback = run(c.mod.meta.options.palette as string[]);
  console.log(
    `${c.id}\t${c.mod.meta.size.join("x")}\t${c.mod.meta.duration}s\tloop=${c.mod.meta.loop}\tactor=${c.mod.meta.actor ?? "-"}\tkind=${c.mod.create ? "create" : "draw"}\tfirst=${recolored.first}\tpeak=${(recolored.peak * 100).toFixed(1)}%\tmean=${(recolored.mean * 100).toFixed(1)}%\tms/frame@120Hz=${recolored.ms.toFixed(3)}\tdone=${createPlayer(c.mod, { seed: 1, ...c.options }).done()}`,
  );
}
