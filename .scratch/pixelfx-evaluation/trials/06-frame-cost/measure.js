import * as THREE from "three";
import { actTiming, clearFrame, composite, createFrame, createFx } from "pixelfx";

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

export const BUDGETS = { render60Ms: 1000 / 60, substep120Ms: 1000 / 120 };
export const MOBILE_PROXY_FACTOR = 4;

export function median(values) {
  if (!values.length) throw new Error("median of empty sample");
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function budgetVerdict(msPerUnit, budgetMs) {
  return msPerUnit <= budgetMs ? "within-budget" : "over-budget";
}

export function mobileProxy(medianMsPerStep) {
  return {
    status: "not-measured",
    label: "proxy",
    factor: MOBILE_PROXY_FACTOR,
    proxyMs: medianMsPerStep * MOBILE_PROXY_FACTOR,
    verdict: budgetVerdict(medianMsPerStep * MOBILE_PROXY_FACTOR, BUDGETS.substep120Ms),
  };
}

const nonTransparent = (out) => {
  let n = 0;
  for (let i = 3; i < out.length; i += 4) if (out[i] !== 0) n++;
  return n;
};

function makePlayer(mod, options) {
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

// One fresh run of `steps` canvas-2D 1/120 steps; returns ms per step.
function runCanvasOnce(mod, options, steps) {
  const player = makePlayer(mod, options);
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

// Three.js step logic from trials/05-threejs/fx-sprite.js, CPU side:
// real THREE.CanvasTexture/Sprite, stub canvas/ctx (putImageData records
// only), needsUpdate observed via texture.version. No WebGL.
function makeThreePlayer(mod, options) {
  const [w, h] = mod.meta.size;
  const frame = createFrame(w, h);
  const image = { data: new Uint8ClampedArray(w * h * 4), width: w, height: h };
  const canvas = { width: w, height: h };
  const puts = [];
  const ctx = { putImageData: (img) => puts.push(img) };
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  texture.generateMipmaps = false;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true }));
  sprite.scale.set(w * 4, h * 4, 1);
  let fx = createFx(mod, { x: mod.meta.origin[0], y: mod.meta.origin[1], seed: 1, ...options });
  const step = 1 / (mod.meta.fps || 30);
  let acc = 0;
  return {
    texture,
    puts,
    done: () => fx.done(),
    advance(delta) {
      acc = Math.min(acc + Math.max(0, delta), 0.1);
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
  };
}

function runThreeOnce(mod, options, steps) {
  const player = makeThreePlayer(mod, options);
  const versionBefore = player.texture.version;
  const t0 = performance.now();
  for (let i = 0; i < steps; i++) player.advance(1 / (mod.meta.fps || 30));
  return { msPerTick: (performance.now() - t0) / steps, puts: player.puts.length, bumps: player.texture.version - versionBefore };
}

export function measureThreeJs(id, mod, options = {}, { reps = 5 } = {}) {
  const steps = Math.ceil(mod.meta.duration * (mod.meta.fps || 30));
  const runs = Array.from({ length: reps }, () => runThreeOnce(mod, options, steps));
  const med = median(runs.map((r) => r.msPerTick));
  return {
    id,
    mode: "threejs",
    duration: mod.meta.duration,
    loop: !!mod.meta.loop,
    fps: mod.meta.fps || 30,
    steps,
    reps,
    runsMsPerTick: runs.map((r) => r.msPerTick),
    medianMsPerTick: med,
    minMsPerTick: Math.min(...runs.map((r) => r.msPerTick)),
    maxMsPerTick: Math.max(...runs.map((r) => r.msPerTick)),
    putImageDataCalls: runs[0].puts,
    textureVersionBumps: runs[0].bumps,
    verdictRender60: budgetVerdict(med, BUDGETS.render60Ms),
  };
}

export function validateTimingRecord(rec) {
  if (!rec || typeof rec !== "object") return false;
  if (typeof rec.id !== "string" || !rec.id || !["canvas-2d", "threejs"].includes(rec.mode)) return false;
  if (!Number.isFinite(rec.duration) || !Number.isInteger(rec.steps) || rec.steps <= 0) return false;
  if (!Number.isInteger(rec.reps) || rec.reps < 1) return false;
  if (rec.mode === "canvas-2d") {
    if (!Array.isArray(rec.runsMsPerStep) || rec.runsMsPerStep.length !== rec.reps) return false;
    if (!Number.isFinite(rec.medianMsPerStep)) return false;
    if (!["within-budget", "over-budget"].includes(rec.verdictSubstep120)) return false;
    if (!["within-budget", "over-budget"].includes(rec.verdictRender60)) return false;
    if (!rec.mobileProxy || rec.mobileProxy.status !== "not-measured" || !Number.isFinite(rec.mobileProxy.proxyMs)) return false;
  } else {
    if (!Array.isArray(rec.runsMsPerTick) || rec.runsMsPerTick.length !== rec.reps) return false;
    if (!Number.isFinite(rec.medianMsPerTick)) return false;
    if (rec.putImageDataCalls !== rec.steps || rec.textureVersionBumps !== rec.steps) return false;
    if (!["within-budget", "over-budget"].includes(rec.verdictRender60)) return false;
  }
  return true;
}

// Acting: meta act data (actTiming) + one 1/120 frame run. Window:
// one-shots run duration + 1.0s overshoot (to see post-duration
// transparency / done); loopers run exactly one period. first/last ink
// and first fully-transparent step after ink are measured, not guessed.
export function measureActing(id, mod, options = {}) {
  const act = actTiming(mod);
  const stepsRun = mod.meta.loop
    ? Math.ceil(mod.meta.duration * 120)
    : Math.ceil(mod.meta.duration * 120) + 120;
  const player = makePlayer(mod, options);
  const out = new Uint8ClampedArray(player.w * player.h * 4);
  let firstInkStep = null;
  let lastInkStep = null;
  let firstTransparentAfterInkStep = null;
  let doneStep = null;
  for (let i = 0; i < stepsRun; i++) {
    player.step(out, 1 / 120);
    const ink = nonTransparent(out);
    if (ink > 0) {
      if (firstInkStep === null) firstInkStep = i;
      lastInkStep = i;
    } else if (firstInkStep !== null && firstTransparentAfterInkStep === null) {
      firstTransparentAfterInkStep = i;
    }
    if (doneStep === null && player.fx.done()) doneStep = i;
  }
  const sec = (step) => (step === null ? null : step / 120);
  return {
    id,
    loop: !!mod.meta.loop,
    duration: mod.meta.duration,
    stepsRun,
    window: mod.meta.loop ? "one-loop-period" : "duration+1.0s",
    actWindupSec: act ? act.windup : null,
    actRecoverySec: act ? act.recovery : null,
    actHits: act ? act.hits.map((h) => ({ ...h, freezeFrames120: Math.round(h.freeze * 120) })) : [],
    firstInkStep,
    firstInkSec: sec(firstInkStep),
    lastInkStep,
    lastInkSec: sec(lastInkStep),
    firstTransparentAfterInkStep,
    firstTransparentAfterInkSec: sec(firstTransparentAfterInkStep),
    doneStep,
    doneSec: sec(doneStep),
  };
}