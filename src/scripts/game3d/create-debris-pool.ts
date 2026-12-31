import type { DebrisKind } from "./simulation-config";

export interface DebrisState {
  id: number;
  active: boolean;
  kind: DebrisKind;
  hitsTaken: number;
  x: number;
  y: number;
  // Height a Drifter moves around.
  baseY: number;
  z: number;
  radius: number;
}

interface DebrisPool {
  readonly items: readonly DebrisState[];
  acquire: (
    x: number,
    y: number,
    z: number,
    radius: number,
    kind?: DebrisKind,
  ) => DebrisState | null;
  release: (debris: DebrisState) => void;
  reset: () => void;
}

export default function createDebrisPool(capacity: number): DebrisPool {
  const size = Math.max(0, Math.floor(capacity));
  const items: DebrisState[] = Array.from({ length: size }, () => ({
    id: 0,
    active: false,
    kind: "rock",
    hitsTaken: 0,
    x: 0,
    y: 0,
    baseY: 0,
    z: 0,
    radius: 0,
  }));
  let nextId = 1;

  const acquire: DebrisPool["acquire"] = (x, y, z, radius, kind = "rock") => {
    for (const debris of items) {
      if (debris.active) continue;
      debris.id = nextId++;
      debris.active = true;
      debris.kind = kind;
      debris.hitsTaken = 0;
      debris.x = x;
      debris.y = y;
      debris.baseY = y;
      debris.z = z;
      debris.radius = radius;
      return debris;
    }
    return null;
  };

  const release = (debris: DebrisState) => {
    debris.active = false;
  };

  const reset = () => {
    for (const debris of items) {
      debris.id = 0;
      debris.active = false;
      debris.x = 0;
      debris.y = 0;
      debris.z = 0;
      debris.radius = 0;
    }
    nextId = 1;
  };

  return { items, acquire, release, reset };
}
