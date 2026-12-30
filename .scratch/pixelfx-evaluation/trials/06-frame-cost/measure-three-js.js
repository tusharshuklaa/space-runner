import * as THREE from "three";
import { clearFrame, composite, createFrame, createFx } from "pixelfx";
import { BUDGETS } from "./budgets.js";
import { budgetVerdict } from "./budget-verdict.js";
import { median } from "./median.js";

// Three.js step logic from trials/05-threejs/create-fx-sprite.js, CPU side:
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
