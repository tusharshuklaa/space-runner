import { actTiming } from "pixelfx";
import { EFFECTS } from "./effects.js";
import { GAME_RAMP } from "./game-ramp.js";
import { createPlayer } from "./create-player.js";

function run(mod, palette) {
  const player = createPlayer(mod, { seed: 1, palette });
  const out = new Uint8ClampedArray(player.w * player.h * 4);
  const steps = Math.round(mod.meta.duration * 120) + 2;
  let framesWithPx = 0, maxNonTransparent = 0;
  const colors = new Map();
  for (let i = 0; i < steps; i++) {
    player.step(out, 1 / 120);
    let n = 0;
    for (let j = 0; j < out.length; j += 4)
      if (out[j + 3] > 0) { n++; colors.set(`${out[j]},${out[j + 1]},${out[j + 2]}`, (colors.get(`${out[j]},${out[j + 1]},${out[j + 2]}`) ?? 0) + 1); }
    if (n > 0) framesWithPx++;
    maxNonTransparent = Math.max(maxNonTransparent, n);
  }
  return { player, steps, framesWithPx, maxNonTransparent, colors };
}

const key = (c) => `${parseInt(c.slice(1, 3), 16)},${parseInt(c.slice(3, 5), 16)},${parseInt(c.slice(5, 7), 16)}`;
for (const { id, mod } of EFFECTS) {
  const recolored = run(mod, GAME_RAMP);
  const fallback = run(mod, null);
  let diff = 0;
  for (const k of recolored.colors.keys()) if (!fallback.colors.has(k)) diff++;
  for (const k of fallback.colors.keys()) if (!recolored.colors.has(k)) diff++;
  const exactHits = GAME_RAMP.filter((c) => c.toLowerCase() !== "#ffffff").reduce((s, c) => s + (recolored.colors.get(key(c)) ?? 0), 0);
  console.log(JSON.stringify({
    id, name: mod.meta.name, size: mod.meta.size, origin: mod.meta.origin,
    duration: mod.meta.duration, loop: mod.meta.loop, fps: mod.meta.fps, actor: mod.meta.actor ?? null,
    act: actTiming(mod) ? { windup: actTiming(mod).windup, hits: actTiming(mod).hits } : null,
    defaultPalette: mod.meta.options.palette, resampledPalette: recolored.player.fx.options.palette,
    steps: recolored.steps, framesWithPx: recolored.framesWithPx,
    coveragePct: +((100 * recolored.framesWithPx) / recolored.steps).toFixed(1),
    maxNonTransparent: recolored.maxNonTransparent, framePixels: mod.meta.size[0] * mod.meta.size[1],
    distinctColors: recolored.colors.size, distinctColorsDefault: fallback.colors.size,
    colorSetDiff: diff, exactNonWhiteTrialHexHits: exactHits, done: recolored.player.done(),
  }));
}
