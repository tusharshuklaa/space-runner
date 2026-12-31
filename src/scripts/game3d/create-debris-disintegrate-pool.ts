import { type Scene, Sprite, SpriteMaterial, type Texture, type TextureLoader } from "three";
import configurePixelTexture from "./configure-pixel-texture";

interface DebrisDisintegratePool {
  trigger: (x: number, y: number, z: number, debrisScale: number, reducedMotion: boolean) => void;
  update: (dtMs: number) => void;
  clear: () => void;
  dispose: () => void;
}

const DISINTEGRATE_FRAMES = 6;
const FRAME_MS = 50;
const START_DELAY_MS = 70;
const TOTAL_DURATION_MS = START_DELAY_MS + DISINTEGRATE_FRAMES * FRAME_MS;
// debris-disintegrate.png is 32x32 logical px vs debris.png 16x16 -> 2x scale.
const SHEET_SCALE_RATIO = 2;

interface DisintegrateSlot {
  sprite: Sprite;
  texture: Texture;
  material: SpriteMaterial;
  elapsedMs: number;
  active: boolean;
}

export default function createDebrisDisintegratePool(
  scene: Scene,
  loader: TextureLoader,
  poolSize = 6,
): DebrisDisintegratePool {
  const baseTexture = configurePixelTexture(
    loader.load("./dist/assets/images/debris-disintegrate.png"),
    DISINTEGRATE_FRAMES,
  );

  const slots: DisintegrateSlot[] = Array.from({ length: Math.max(1, poolSize) }, () => {
    const texture = baseTexture.clone();
    texture.needsUpdate = true;
    const material = new SpriteMaterial({ map: texture, transparent: true, depthWrite: false });
    const sprite = new Sprite(material);
    // Render over lingering hit-flash ink (renderOrder 1) at 70ms per motion-contract.md.
    sprite.renderOrder = 2;
    sprite.visible = false;
    scene.add(sprite);
    return { sprite, texture, material, elapsedMs: 0, active: false };
  });
  let cursor = 0;

  const trigger: DebrisDisintegratePool["trigger"] = (x, y, z, debrisScale, reducedMotion) => {
    if (reducedMotion) return;
    const slot = slots[cursor];
    cursor = (cursor + 1) % slots.length;
    slot.active = true;
    slot.elapsedMs = 0;
    const size = debrisScale * SHEET_SCALE_RATIO;
    slot.sprite.position.set(x, y, z);
    slot.sprite.scale.set(size, size, 1);
    slot.sprite.visible = false;
    slot.texture.offset.x = 0;
  };

  const update = (dtMs: number) => {
    for (const slot of slots) {
      if (!slot.active) continue;
      slot.elapsedMs += dtMs;
      if (slot.elapsedMs < START_DELAY_MS) {
        slot.sprite.visible = false;
        continue;
      }
      if (slot.elapsedMs >= TOTAL_DURATION_MS) {
        slot.active = false;
        slot.sprite.visible = false;
        continue;
      }
      const frame = Math.min(
        DISINTEGRATE_FRAMES - 1,
        Math.floor((slot.elapsedMs - START_DELAY_MS) / FRAME_MS),
      );
      slot.texture.offset.x = frame / DISINTEGRATE_FRAMES;
      slot.sprite.visible = true;
    }
  };

  const clear = () => {
    for (const slot of slots) {
      slot.active = false;
      slot.elapsedMs = 0;
      slot.sprite.visible = false;
    }
  };

  const dispose = () => {
    for (const slot of slots) {
      scene.remove(slot.sprite);
      slot.texture.dispose();
      slot.material.dispose();
    }
    baseTexture.dispose();
  };

  return { trigger, update, clear, dispose };
}
