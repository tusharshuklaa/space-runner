export interface BeamBlock {
  // Counts away from the Gap: 1 touches its top, -1 touches its bottom.
  index: number;
  bottom: number;
  top: number;
  hits: number;
}

export interface BeamState {
  id: number;
  active: boolean;
  z: number;
  width: number;
  depth: number;
  gapBottom: number;
  gapTop: number;
  cleared: boolean;
  cracks: BeamBlock[];
  breach: BeamBlock | null;
  passedOutsideGap: boolean;
}

interface BeamPool {
  readonly items: readonly BeamState[];
  acquire: (
    z: number,
    width: number,
    depth: number,
    gapBottom: number,
    gapTop: number,
  ) => BeamState | null;
  release: (beam: BeamState) => void;
  reset: () => void;
}

export default function createBeamPool(capacity: number): BeamPool {
  const size = Math.max(0, Math.floor(capacity));
  const items: BeamState[] = Array.from({ length: size }, () => ({
    id: 0,
    active: false,
    z: 0,
    width: 0,
    depth: 0,
    gapBottom: 0,
    gapTop: 0,
    cleared: false,
    cracks: [],
    breach: null,
    passedOutsideGap: false,
  }));
  let nextId = 1;

  const acquire: BeamPool["acquire"] = (z, width, depth, gapBottom, gapTop) => {
    for (const beam of items) {
      if (beam.active) continue;
      beam.id = nextId++;
      beam.active = true;
      beam.z = z;
      beam.width = width;
      beam.depth = depth;
      beam.gapBottom = gapBottom;
      beam.gapTop = gapTop;
      beam.cleared = false;
      beam.cracks = [];
      beam.breach = null;
      beam.passedOutsideGap = false;
      return beam;
    }
    return null;
  };

  const release = (beam: BeamState) => {
    beam.active = false;
    beam.cleared = false;
  };

  const reset = () => {
    for (const beam of items) {
      beam.id = 0;
      beam.active = false;
      beam.z = 0;
      beam.cleared = false;
    }
    nextId = 1;
  };

  return { items, acquire, release, reset };
}
