import { BufferGeometry, Color, Float32BufferAttribute, Points, PointsMaterial } from "three";

// Matches asset-contract.md starfield ratios: 70% panel, 24% beam, 6% text.
const STAR_COLORS = {
  panel: new Color(0x32246a),
  beam: new Color(0x2f86c9),
  text: new Color(0xfff8e8),
};

const MAX_STAR_COUNT = 600;
const SKY_DISTANCE = 90;
const CAMERA_OFFSET_Y = 12;
const CAMERA_LOOK_Y = 5.2;
const CAMERA_LOOK_DZ = 16;
const TAN_HALF_FOV = Math.tan((60 * Math.PI) / 360);

// Deterministic PRNG so star placement stays stable across loads without Math.random jitter.
const nextRand = (seed: { value: number }) => {
  seed.value = (seed.value * 1664525 + 1013904223) >>> 0;
  return seed.value / 0x100000000;
};

const forwardLen = Math.hypot(CAMERA_LOOK_Y - CAMERA_OFFSET_Y, CAMERA_LOOK_DZ);
const FWD_Y = (CAMERA_LOOK_Y - CAMERA_OFFSET_Y) / forwardLen;
const FWD_Z = CAMERA_LOOK_DZ / forwardLen;
// up = forward x right (right = [1, 0, 0]).
const UP_Y = FWD_Z;
const UP_Z = -FWD_Y;

export default function createStarfield(
  width: number,
  height: number,
  pixelSize: number,
): {
  points: Points<BufferGeometry, PointsMaterial>;
  resize: (width: number, height: number, pixelSize: number) => void;
  dispose: () => void;
} {
  const geometry = new BufferGeometry();
  const material = new PointsMaterial({
    size: Math.max(1, Math.round(pixelSize)),
    sizeAttenuation: false,
    vertexColors: true,
    depthWrite: false,
    fog: false,
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;

  let lastLogicalW = -1;
  let lastLogicalH = -1;
  let lastPx = -1;

  const rebuild = (w: number, h: number, px: number) => {
    const safePx = Math.max(1, Math.round(px));
    const safeW = Math.max(1, w);
    const safeH = Math.max(1, h);
    const logicalW = Math.max(1, Math.floor(safeW / safePx));
    const logicalH = Math.max(1, Math.floor(safeH / safePx));
    material.size = safePx;
    if (logicalW === lastLogicalW && logicalH === lastLogicalH && safePx === lastPx) return;
    lastLogicalW = logicalW;
    lastLogicalH = logicalH;
    lastPx = safePx;

    const starCount = Math.min(
      MAX_STAR_COUNT,
      Math.max(1, Math.round((logicalW * logicalH) / 650)),
    );
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const panelEnd = Math.round(starCount * 0.7);
    const beamEnd = panelEnd + Math.round(starCount * 0.24);
    const halfH = SKY_DISTANCE * TAN_HALF_FOV;
    const halfW = halfH * (safeW / safeH);
    const seed = { value: 0x51a4f7 };

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const ix = Math.floor(nextRand(seed) * logicalW);
      const iy = Math.floor(nextRand(seed) * logicalH);
      const u = ((ix + 0.5) / logicalW) * 2 - 1;
      const v = 1 - ((iy + 0.5) / logicalH) * 2;
      positions[i3] = u * halfW;
      positions[i3 + 1] = CAMERA_OFFSET_Y + FWD_Y * SKY_DISTANCE + UP_Y * (v * halfH);
      positions[i3 + 2] = FWD_Z * SKY_DISTANCE + UP_Z * (v * halfH);

      const color =
        i < panelEnd ? STAR_COLORS.panel : i < beamEnd ? STAR_COLORS.beam : STAR_COLORS.text;
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  };

  rebuild(width, height, pixelSize);

  return {
    points,
    resize: rebuild,
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}
