import { type Scene, Sprite, SpriteMaterial, type Texture, type TextureLoader } from "three";
import configurePixelTexture from "./configure-pixel-texture";
import type { DebrisState } from "./create-debris-pool";
import type { DebrisKind } from "./simulation-config";

interface DebrisMeshPool {
  readonly textures: Record<DebrisKind, Texture>;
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
  const load = (name: string) =>
    configurePixelTexture(loader.load(`./dist/assets/images/${name}.png`), DEBRIS_FRAMES);
  const makeMaterial = (map: Texture) =>
    new SpriteMaterial({ map, transparent: true, depthWrite: false });

  const textures = {
    rock: load("debris"),
    heavy: load("debris-heavy"),
    drifter: load("debris-drifter"),
  };
  const rock = makeMaterial(textures.rock);
  const drifter = makeMaterial(textures.drifter);
  // Heavy frames are damage, not motion, so each needs its own offset.
  const heavy = Array.from({ length: DEBRIS_FRAMES }, (_, frame) => {
    const map = textures.heavy.clone();
    map.offset.x = frame / DEBRIS_FRAMES;
    map.needsUpdate = true;
    return makeMaterial(map);
  });

  const sprites: Sprite[] = Array.from({ length: Math.max(0, poolSize) }, () => {
    const sprite = new Sprite(rock);
    sprite.visible = false;
    scene.add(sprite);
    return sprite;
  });

  const materialFor = ({ kind, hitsTaken }: DebrisState) => {
    if (kind === "heavy") return heavy[Math.min(hitsTaken, DEBRIS_FRAMES - 1)];
    return kind === "drifter" ? drifter : rock;
  };

  const sync: DebrisMeshPool["sync"] = (debrisList, ambientMs, reducedMotion) => {
    const frame = reducedMotion ? 0 : Math.floor(ambientMs / DEBRIS_FRAME_MS) % DEBRIS_FRAMES;
    textures.rock.offset.x = frame / DEBRIS_FRAMES;
    textures.drifter.offset.x = frame / DEBRIS_FRAMES;

    for (let i = 0; i < sprites.length; i++) {
      const sprite = sprites[i];
      const debris = debrisList[i];
      if (!debris?.active) {
        sprite.visible = false;
        continue;
      }
      const size = debris.radius * DEBRIS_SCALE_FACTOR;
      sprite.visible = true;
      sprite.material = materialFor(debris);
      sprite.position.set(debris.x, debris.y, debris.z);
      sprite.scale.set(size, size, 1);
    }
  };

  const dispose = () => {
    for (const sprite of sprites) {
      scene.remove(sprite);
    }
    for (const material of [rock, drifter, ...heavy]) {
      material.map?.dispose();
      material.dispose();
    }
    textures.heavy.dispose();
  };

  return { textures, sync, dispose };
}
