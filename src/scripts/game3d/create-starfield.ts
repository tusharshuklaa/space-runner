import { BufferGeometry, Color, Float32BufferAttribute, Points, PointsMaterial } from "three";

// Matches asset-contract.md starfield ratios: 70% panel, 24% beam, 6% text.
const STAR_COLORS = {
  panel: new Color(0x32246a),
  beam: new Color(0x2f86c9),
  text: new Color(0xfff8e8),
};

const STAR_COUNT = 260;

// Deterministic PRNG so star placement stays stable across loads without Math.random jitter.
const nextRand = (seed: { value: number }) => {
  seed.value = (seed.value * 1664525 + 1013904223) >>> 0;
  return seed.value / 0x100000000;
};

export default function createStarfield(pixelSize: number): {
  points: Points<BufferGeometry, PointsMaterial>;
  setPixelSize: (px: number) => void;
  dispose: () => void;
} {
  const positions = new Float32Array(STAR_COUNT * 3);
  const colors = new Float32Array(STAR_COUNT * 3);
  const seed = { value: 0x51a4f7 };

  for (let i = 0; i < STAR_COUNT; i++) {
    const i3 = i * 3;
    // Spread across the far sky dome relative to the camera.
    positions[i3] = (nextRand(seed) - 0.5) * 140;
    positions[i3 + 1] = (nextRand(seed) - 0.4) * 90;
    positions[i3 + 2] = 65 + nextRand(seed) * 45;

    const pick = nextRand(seed);
    const color =
      pick < 0.7 ? STAR_COLORS.panel : pick < 0.94 ? STAR_COLORS.beam : STAR_COLORS.text;
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));

  const material = new PointsMaterial({
    size: Math.max(1, Math.round(pixelSize)),
    sizeAttenuation: false,
    vertexColors: true,
    depthWrite: false,
    fog: false,
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;

  return {
    points,
    setPixelSize: (px: number) => {
      material.size = Math.max(1, Math.round(px));
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}
