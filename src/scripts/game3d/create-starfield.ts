import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Points,
  PointsMaterial,
  Sprite,
  SpriteMaterial,
  type TextureLoader,
} from "three";
import configurePixelTexture from "./configure-pixel-texture";

// Matches asset-contract.md starfield ratios: 70% panel, 24% beam, 6% text.
const STAR_COLORS = {
  panel: new Color(0x32246a),
  beam: new Color(0x2f86c9),
  text: new Color(0xfff8e8),
};

const MAX_STAR_COUNT = 600;
const SKY_DISTANCE = 90;
const EVENTS = [
  { kind: "comet", duration: 2800, fall: 0.16, size: 0.22 },
  { kind: "meteor", duration: 1500, fall: 0.32, size: 0.15 },
  { kind: "hole", duration: 6800, fall: 0, size: 0.19 },
  { kind: "nova", duration: 1900, fall: 0, size: 0.2 },
  { kind: "cruiser", duration: 3800, fall: 0, size: 0.16 },
];

// Deterministic PRNG so star placement stays stable across loads without Math.random jitter.
const nextRand = (seed: { value: number }) => {
  seed.value = (seed.value * 1664525 + 1013904223) >>> 0;
  return seed.value / 0x100000000;
};

export default function createStarfield(loader: TextureLoader): {
  points: Points<BufferGeometry, PointsMaterial>;
  update: (distance: number, elapsedMs: number, reducedMotion: boolean) => void;
  resize: (width: number, height: number, pixelSize: number) => void;
  dispose: () => void;
} {
  const geometry = new BufferGeometry();
  const material = new PointsMaterial({
    sizeAttenuation: false,
    vertexColors: true,
    depthWrite: false,
    fog: false,
  });

  const points = new Points(geometry, material);
  points.frustumCulled = false;
  points.position.z = -SKY_DISTANCE;
  points.renderOrder = -1;
  let previousDistance = 0;

  const map = configurePixelTexture(
    loader.load("./dist/assets/images/sky-events.png"),
    EVENTS.length,
  );
  const visitor = new Sprite(new SpriteMaterial({ map, depthWrite: false }));
  visitor.renderOrder = -1;
  points.add(visitor);
  let event = EVENTS[0];
  let startMs = 0;
  let altitude = 0;
  let origin = 0;

  const updateVisitor = (elapsedMs: number) => {
    if (elapsedMs >= startMs + event.duration) startMs = elapsedMs + 500 + Math.random() * 2000;
    if (elapsedMs < startMs) {
      visitor.visible = false;
      return;
    }
    if (!visitor.visible) {
      const frame = Math.floor(Math.random() * EVENTS.length);
      event = EVENTS[frame];
      map.offset.x = frame / EVENTS.length;
      origin = 0.18 + Math.random() * 0.24;
      altitude = 0.22 + Math.random() * 0.16;
      visitor.visible = true;
    }
    const progress = (elapsedMs - startMs) / event.duration;
    const aspect = points.scale.x / points.scale.y;
    const nova = event.kind === "nova";
    const travel = nova ? 0.09 : 1.1;
    const size = event.size * Math.min(1, aspect * 1.6) * (nova ? 0.2 + progress : 1);
    visitor.scale.set(size / aspect, size, 1);
    visitor.position.set(origin - progress * travel, altitude - progress * event.fall, 0);
    visitor.material.rotation = Math.atan2(event.fall, travel * aspect);
    visitor.material.opacity = 0.65 * Math.min(1, progress * 6, (1 - progress) * 3);
  };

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
    const seed = { value: 0x51a4f7 };

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3;
      const ix = Math.floor(nextRand(seed) * logicalW);
      const iy = Math.floor(nextRand(seed) * logicalH);
      positions[i3] = (ix + 0.5) / logicalW - 0.5;
      positions[i3 + 1] = 0.5 - (iy + 0.5) / logicalH;

      const color =
        i < panelEnd ? STAR_COLORS.panel : i < beamEnd ? STAR_COLORS.beam : STAR_COLORS.text;
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry.setAttribute("color", new Float32BufferAttribute(colors, 3));
  };

  return {
    points,
    update(distance, elapsedMs, reducedMotion) {
      const travel = distance - previousDistance;
      previousDistance = distance;
      if (reducedMotion || elapsedMs === 0) {
        visitor.visible = false;
        startMs = elapsedMs;
        return;
      }
      if (travel <= 0) return;
      updateVisitor(elapsedMs);
      const positions = geometry.getAttribute("position");
      for (let index = 0; index < positions.count; index++) {
        const speed =
          index < positions.count * 0.7 ? 0.002 : index < positions.count * 0.94 ? 0.005 : 0.01;
        const next = positions.getX(index) - travel * speed;
        positions.setX(index, next - Math.floor(next + 0.5));
      }
      positions.needsUpdate = true;
    },
    resize: rebuild,
    dispose: () => {
      map.dispose();
      visitor.material.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}
