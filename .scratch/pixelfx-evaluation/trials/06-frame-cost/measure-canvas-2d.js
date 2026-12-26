// One measurement method, reused unchanged for every kept effect.
// Desktop CPU only (headless bun): no browser, canvas, WebGL or GPU.
// Canvas-2D unit: one 1/120 step (update + clear + draw back/front +
// composite, null bg). 1/120 is the substep unit fx.update subdivides
// to (src/core/fx.js:66-68); trials 02-04 used the same step. The
// exploration table's 1/30 figures bundle 4 substeps + 1 draw/composite,
// so they are not directly comparable to per-1/120 figures.
// three.js unit: one whole 1/meta.fps tick via trials/05-threejs step
// logic (accumulator, update, draw, composite, putImageData stub,
// texture.needsUpdate), CPU side only. No WebGL upload is measured.
// Throttled mobile is NOT MEASURED (no device/emulator/throttling
// browser in this env); mobileProxy() is only a labelled 4x scenario
// (Chrome DevTools 4x CPU preset, per exploration notes §8), never a
// measurement. See evidence/06-frame-cost/report.md.

import { BUDGETS } from "./budgets.js";
import { budgetVerdict } from "./budget-verdict.js";
import { createMeasurementPlayer } from "./create-measurement-player.js";
import { median } from "./median.js";
import { mobileProxy } from "./mobile-proxy.js";

// One fresh run of `steps` canvas-2D 1/120 steps; returns ms per step.
function runCanvasOnce(mod, options, steps) {
  const player = createMeasurementPlayer(mod, options);
  const out = new Uint8ClampedArray(player.w * player.h * 4);
  const t0 = performance.now();
  for (let i = 0; i < steps; i++) player.step(out, 1 / 120);
  return (performance.now() - t0) / steps;
}

export function measureCanvas2D(id, mod, options = {}, { reps = 5 } = {}) {
  const steps = Math.ceil(mod.meta.duration * 120);
  const runsMsPerStep = Array.from({ length: reps }, () => runCanvasOnce(mod, options, steps));
  const med = median(runsMsPerStep);
  return {
    id,
    mode: "canvas-2d",
    duration: mod.meta.duration,
    loop: !!mod.meta.loop,
    fps: mod.meta.fps || 30,
    steps,
    reps,
    runsMsPerStep,
    medianMsPerStep: med,
    minMsPerStep: Math.min(...runsMsPerStep),
    maxMsPerStep: Math.max(...runsMsPerStep),
    verdictSubstep120: budgetVerdict(med, BUDGETS.substep120Ms),
    verdictRender60: budgetVerdict(med, BUDGETS.render60Ms),
    mobileProxy: mobileProxy(med),
  };
}
