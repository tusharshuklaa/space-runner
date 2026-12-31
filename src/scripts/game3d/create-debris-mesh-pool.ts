import { type Scene, Sprite, SpriteMaterial, type Texture, type TextureLoader } from "three";
import configurePixelTexture from "./configure-pixel-texture";
import type { DebrisState } from "./create-debris-pool";

interface DebrisMeshPool {
  readonly baseTexture: Texture;
  sync: (debrisList: readonly DebrisState[], ambientMs: number, reducedMotion: boolean) => void;
  dispose: () => void;
}

const DEBRIS_FRAMES = 4;
const DEBRIS_FRAME_MS = 125;
// Slightly larger than Ship (2.4) per asset-contract.md ("Round, irregular, taller than the Ship").
const DEBRIS_SCALE_FACTOR = 3.6;

export default function createDebrisMeshPool(
  scene: Scene,
  loader: TextureLoader,
  poolSize: number,
): DebrisMeshPool {
  const baseTexture = configurePixelTexture(
    loader.load("./dist/assets/images/debris.png"),
    DEBRIS_FRAMES,
  );
  const material = new SpriteMaterial({
    map: baseTexture,
    transparent: true,
    depthWrite: false,
  });

  const sprites: Sprite[] = Array.from({ length: Math.max(0, poolSize) }, () => {
    const sprite = new Sprite(material);
    sprite.visible = false;
    scene.add(sprite);
    return sprite;
  });

  const sync: DebrisMeshPool["sync"] = (debrisList, ambientMs, reducedMotion) => {
    const frame = reducedMotion ? 0 : Math.floor(ambientMs / DEBRIS_FRAME_MS) % DEBRIS_FRAMES;
    baseTexture.offset.x = frame / DEBRIS_FRAMES;

    for (let i = 0; i < sprites.length; i++) {
      const sprite = sprites[i];
      const debris = debrisList[i];
      if (!debris?.active) {
        sprite.visible = false;
        continue;
      }
      const size = debris.radius * DEBRIS_SCALE_FACTOR;
      sprite.visible = true;
      sprite.position.set(debris.x, debris.y, debris.z);
      sprite.scale.set(size, size, 1);
    }
  };

  const dispose = () => {
    for (const sprite of sprites) {
      scene.remove(sprite);
    }
    material.dispose();
    baseTexture.dispose();
  };

  return { baseTexture, sync, dispose };
}
