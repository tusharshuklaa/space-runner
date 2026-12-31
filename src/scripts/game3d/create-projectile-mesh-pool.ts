import { BoxGeometry, Mesh, MeshBasicMaterial, type Scene } from "three";
import type { ProjectileState } from "./create-projectile-pool";

interface ProjectileMeshPool {
  sync: (projectiles: readonly ProjectileState[]) => void;
  dispose: () => void;
}

const BOLT_OUTER_COLOR = 0xffe684;
const BOLT_CORE_COLOR = 0xfff8e8;

export default function createProjectileMeshPool(
  scene: Scene,
  poolSize: number,
): ProjectileMeshPool {
  const outerGeo = new BoxGeometry(0.24, 0.24, 1.1);
  const coreGeo = new BoxGeometry(0.12, 0.12, 0.85);
  const outerMat = new MeshBasicMaterial({ color: BOLT_OUTER_COLOR });
  const coreMat = new MeshBasicMaterial({ color: BOLT_CORE_COLOR });

  const bolts: Mesh[] = Array.from({ length: Math.max(0, poolSize) }, () => {
    const bolt = new Mesh(outerGeo, outerMat);
    const core = new Mesh(coreGeo, coreMat);
    bolt.add(core);
    bolt.visible = false;
    scene.add(bolt);
    return bolt;
  });

  const sync: ProjectileMeshPool["sync"] = (projectiles) => {
    for (let i = 0; i < bolts.length; i++) {
      const bolt = bolts[i];
      const projectile = projectiles[i];
      if (!projectile?.active) {
        bolt.visible = false;
        continue;
      }
      bolt.visible = true;
      bolt.position.set(projectile.x, projectile.y, projectile.z);
    }
  };

  const dispose = () => {
    for (const bolt of bolts) {
      scene.remove(bolt);
    }
    outerGeo.dispose();
    coreGeo.dispose();
    outerMat.dispose();
    coreMat.dispose();
  };

  return { sync, dispose };
}
