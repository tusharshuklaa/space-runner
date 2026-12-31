export interface ProjectileState {
  id: number;
  active: boolean;
  x: number;
  y: number;
  z: number;
  speed: number;
  radius: number;
}

interface ProjectilePool {
  readonly items: readonly ProjectileState[];
  acquire: (
    x: number,
    y: number,
    z: number,
    speed: number,
    radius: number,
  ) => ProjectileState | null;
  release: (projectile: ProjectileState) => void;
  reset: () => void;
}

export default function createProjectilePool(capacity: number): ProjectilePool {
  const size = Math.max(0, Math.floor(capacity));
  const items: ProjectileState[] = Array.from({ length: size }, () => ({
    id: 0,
    active: false,
    x: 0,
    y: 0,
    z: 0,
    speed: 0,
    radius: 0,
  }));
  let nextId = 1;

  const acquire: ProjectilePool["acquire"] = (x, y, z, speed, radius) => {
    for (const projectile of items) {
      if (projectile.active) continue;
      projectile.id = nextId++;
      projectile.active = true;
      projectile.x = x;
      projectile.y = y;
      projectile.z = z;
      projectile.speed = speed;
      projectile.radius = radius;
      return projectile;
    }
    return null;
  };

  const release = (projectile: ProjectileState) => {
    projectile.active = false;
  };

  const reset = () => {
    for (const projectile of items) {
      projectile.id = 0;
      projectile.active = false;
      projectile.x = 0;
      projectile.y = 0;
      projectile.z = 0;
      projectile.speed = 0;
      projectile.radius = 0;
    }
    nextId = 1;
  };

  return { items, acquire, release, reset };
}
