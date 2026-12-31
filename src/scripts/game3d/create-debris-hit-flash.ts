import { Color, Mesh, PlaneGeometry, type Scene, ShaderMaterial, type Texture } from "three";

export interface DebrisHitFlashEvent {
  id: number;
  x: number;
  y: number;
  z: number;
  frame: number;
  scale: number;
  reducedMotion: boolean;
  texture?: Texture;
}

export type DebrisHitFlashHandler = (event: DebrisHitFlashEvent) => boolean;

interface DebrisHitFlashPool {
  trigger: (event: DebrisHitFlashEvent) => void;
  update: (dtMs: number) => void;
  clear: () => void;
  dispose: () => void;
}

const FLASH_DURATION_MS = 70;
const DEBRIS_FRAMES = 4;
const TEXT_COLOR = 0xfff8e8;

interface FlashSlot {
  mesh: Mesh<PlaneGeometry, ShaderMaterial>;
  elapsedMs: number;
  active: boolean;
}

// Solid flat `text` (#fff8e8) silhouette masked by debris.png alpha — fallback when no pixelfx handler is set.
export default function createDebrisHitFlash(
  scene: Scene,
  debrisTexture: Texture,
  poolSize = 6,
): DebrisHitFlashPool {
  const geometry = new PlaneGeometry(1, 1);
  const color = new Color(TEXT_COLOR);

  const slots: FlashSlot[] = Array.from({ length: Math.max(1, poolSize) }, () => {
    const material = new ShaderMaterial({
      uniforms: {
        uMap: { value: debrisTexture },
        uColor: { value: color },
        uFrameOffset: { value: 0 },
        uFrameScale: { value: 1 / DEBRIS_FRAMES },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D uMap;
        uniform vec3 uColor;
        uniform float uFrameOffset;
        uniform float uFrameScale;
        varying vec2 vUv;
        void main() {
          vec2 frameUv = vec2(uFrameOffset + vUv.x * uFrameScale, vUv.y);
          vec4 texel = texture2D(uMap, frameUv);
          if (texel.a < 0.5) discard;
          gl_FragColor = vec4(uColor, 1.0);
        }
      `,
      transparent: true,
      depthWrite: false,
    });
    const mesh = new Mesh(geometry, material);
    // Face -Z toward the trailing camera; render under disintegration (renderOrder 2).
    mesh.rotation.y = Math.PI;
    mesh.renderOrder = 1;
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, elapsedMs: 0, active: false };
  });
  let cursor = 0;

  const trigger = (event: DebrisHitFlashEvent) => {
    const slot = slots[cursor];
    cursor = (cursor + 1) % slots.length;
    slot.active = true;
    slot.elapsedMs = 0;
    slot.mesh.visible = true;
    slot.mesh.position.set(event.x, event.y, event.z);
    slot.mesh.scale.set(event.scale, event.scale, 1);
    slot.mesh.material.uniforms.uMap.value = event.texture ?? debrisTexture;
    const frameIndex = event.reducedMotion ? 0 : Math.abs(Math.floor(event.frame)) % DEBRIS_FRAMES;
    slot.mesh.material.uniforms.uFrameOffset.value = frameIndex / DEBRIS_FRAMES;
  };

  const update = (dtMs: number) => {
    for (const slot of slots) {
      if (!slot.active) continue;
      slot.elapsedMs += dtMs;
      if (slot.elapsedMs >= FLASH_DURATION_MS) {
        slot.active = false;
        slot.mesh.visible = false;
      }
    }
  };

  const clear = () => {
    for (const slot of slots) {
      slot.active = false;
      slot.elapsedMs = 0;
      slot.mesh.visible = false;
    }
  };

  const dispose = () => {
    for (const slot of slots) {
      scene.remove(slot.mesh);
      slot.mesh.material.dispose();
    }
    geometry.dispose();
  };

  return { trigger, update, clear, dispose };
}
