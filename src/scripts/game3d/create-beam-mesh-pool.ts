import {
  Color,
  Mesh,
  type PerspectiveCamera,
  PlaneGeometry,
  type Scene,
  ShaderMaterial,
  Vector3,
  Vector4,
} from "three";
import type { BeamState } from "./create-beam-pool";

interface BeamMeshPool {
  sync: (beams: readonly BeamState[], camera: PerspectiveCamera, ambientMs: number) => void;
  dispose: () => void;
}

// Blue, cyan, violet, magenta: equal luminance, clear of the danger, Debris and Ship hues.
const BEAM_COLORS = [0x2f86c9, 0x1a8c98, 0x9a68e0, 0xc850b8];
const TEXT_COLOR = 0xfff8e8;
const VOID_COLOR = 0x07060f;
// Wide enough for the halo, tall enough to leave the screen at any distance.
const BEAM_WIDTH = 3;
const BEAM_HEIGHT = 100;
const MAX_CRACKS = 12;
const OFFSCREEN_Y = 1000;

const VERTEX_SHADER = `
  varying vec2 vPos;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vPos = vec2(position.x, world.y);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const FRAGMENT_SHADER = `
  uniform vec3 uColor;
  uniform vec3 uHot;
  uniform vec3 uVoid;
  uniform float uTime;
  uniform float uSeed;
  uniform vec4 uOpenings;
  uniform vec3 uCracks[${MAX_CRACKS}];
  varying vec2 vPos;
  const float PX = 0.15;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float outside(vec2 opening) {
    return max(opening.x - vPos.y, vPos.y - opening.y);
  }

  void main() {
    float edge = min(outside(uOpenings.xy), outside(uOpenings.zw));
    if (edge < 0.0) discard;

    vec2 cell = floor(vPos / PX);
    float x = abs(cell.x + 0.5) * PX;
    float flow = hash(vec2(floor(cell.x / 2.0) + uSeed, floor((cell.y - floor(uTime * 14.0)) / 6.0)));
    vec3 color = uColor;
    float alpha = 1.0;

    if (x < 0.2) {
      color = mix(uColor, uHot, flow > 0.35 ? 0.85 : 0.6);
    } else if (x < 0.4) {
      color = mix(uColor, uHot, flow > 0.7 ? 0.45 : 0.2);
    } else if (x > 0.6) {
      alpha = x < 0.8 ? 0.4 : x < 1.05 ? 0.2 : x < 1.35 ? 0.09 : 0.0;
      if (hash(vec2(cell.x + uSeed, cell.y - floor(uTime * 5.0))) > 0.975) {
        color = uHot;
        alpha = 0.85 - x * 0.4;
      }
    }

    if (x < 0.6) {
      for (int i = 0; i < ${MAX_CRACKS}; i++) {
        vec3 crack = uCracks[i];
        if (crack.z < 0.5 || vPos.y < crack.x || vPos.y > crack.y) continue;
        float first = abs(mod(cell.y + uSeed, 6.0) - 3.0) - 2.0;
        float second = 1.0 - abs(mod(cell.y + uSeed, 8.0) - 4.0);
        if (cell.x == first || (crack.z > 1.5 && (cell.x == second || cell.x == second - 1.0))) color = uVoid;
      }
    }

    if (edge < PX * 2.0 && x < 0.75) {
      color = uHot;
      alpha = 1.0;
    }
    if (alpha == 0.0) discard;
    gl_FragColor = vec4(color, alpha);
    #include <colorspace_fragment>
  }
`;

export default function createBeamMeshPool(scene: Scene, poolSize: number): BeamMeshPool {
  const geometry = new PlaneGeometry(BEAM_WIDTH, BEAM_HEIGHT);
  const hot = new Color(TEXT_COLOR);
  const dark = new Color(VOID_COLOR);
  const facing = new Vector3();
  let lastColor = -1;

  const slots = Array.from({ length: poolSize }, () => {
    const material = new ShaderMaterial({
      uniforms: {
        uColor: { value: new Color() },
        uHot: { value: hot },
        uVoid: { value: dark },
        uTime: { value: 0 },
        uSeed: { value: 0 },
        uOpenings: { value: new Vector4() },
        uCracks: { value: Array.from({ length: MAX_CRACKS }, () => new Vector3()) },
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
    const mesh = new Mesh(geometry, material);
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, uniforms: material.uniforms, beamId: 0 };
  });

  const pickColor = () => {
    const others = BEAM_COLORS.filter((color) => color !== lastColor);
    lastColor = others[Math.floor(Math.random() * others.length)];
    return lastColor;
  };

  const sync: BeamMeshPool["sync"] = (beams, camera, ambientMs) => {
    camera.getWorldDirection(facing);
    const yaw = Math.atan2(-facing.x, -facing.z);
    slots.forEach((slot, i) => {
      const { mesh, uniforms } = slot;
      const beam = beams[i];
      mesh.visible = Boolean(beam?.active);
      if (!mesh.visible) {
        slot.beamId = 0;
        return;
      }
      if (slot.beamId !== beam.id) {
        slot.beamId = beam.id;
        uniforms.uColor.value.set(pickColor());
        uniforms.uSeed.value = beam.id % 97;
      }
      mesh.position.set(0, 0, beam.z);
      mesh.rotation.y = yaw;
      uniforms.uTime.value = ambientMs / 1000;
      uniforms.uOpenings.value.set(
        beam.gapBottom,
        beam.gapTop,
        beam.breach?.bottom ?? OFFSCREEN_Y,
        beam.breach?.top ?? OFFSCREEN_Y,
      );
      uniforms.uCracks.value.forEach((crack: Vector3, index: number) => {
        const block = beam.cracks[index];
        crack.set(block?.bottom ?? 0, block?.top ?? 0, block?.hits ?? 0);
      });
    });
  };

  const dispose = () => {
    for (const { mesh } of slots) {
      scene.remove(mesh);
      mesh.material.dispose();
    }
    geometry.dispose();
  };

  return { sync, dispose };
}
