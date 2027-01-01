export type DebrisKind = "rock" | "heavy" | "drifter";

export interface Stage {
  readonly fromScore: number;
  readonly forwardSpeed: number;
  readonly beamGapHeight: number;
  readonly beamSpawnIntervalMs: number;
  // Infinity means no Debris.
  readonly debrisSpawnIntervalMs: number;
  // Picked evenly; repeat a kind to make it more common.
  readonly debrisKinds: readonly DebrisKind[];
}

export interface SimulationConfig {
  // Ordered by fromScore; numbers blend from one Stage to the next.
  readonly stages: readonly Stage[];
  readonly corridorHeight: number;
  readonly eventHorizonY: number;
  // Height above the Event Horizon hidden by the Black Hole; Gaps and Debris stay above it.
  readonly swirlHeight: number;
  readonly ceilingY: number;
  readonly shipStartY: number;
  readonly shipRadius: number;
  readonly gravity: number;
  readonly boostVelocity: number;
  readonly boostDurationMs: number;
  readonly boostReducedDurationMs: number;
  readonly eventHorizonDeathMs: number;
  readonly crashDeathMs: number;
  readonly reducedDeathMs: number;
  readonly skipDeathFromMs: number;
  readonly beamPoolSize: number;
  readonly beamWidth: number;
  readonly beamDepth: number;
  readonly beamGapMargin: number;
  readonly beamInitialSpawnDistance: number;
  readonly beamSpawnDistance: number;
  // Z offset behind Ship where a cleared Beam awards Score.
  readonly beamClearOffsetZ: number;
  readonly beamDespawnOffsetZ: number;
  readonly beamClearScore: number;
  readonly beamBreachScore: number;
  readonly beamBreachHits: number;
  readonly debrisPoolSize: number;
  readonly debrisRadius: number;
  readonly debrisVerticalMargin: number;
  readonly debrisBeamClearanceZ: number;
  readonly debrisInitialSpawnDistance: number;
  readonly debrisSpawnDistance: number;
  readonly debrisDespawnOffsetZ: number;
  readonly debrisDestroyScore: number;
  readonly heavyRadius: number;
  readonly heavyHits: number;
  readonly heavyDestroyScore: number;
  readonly drifterReach: number;
  readonly drifterPeriodMs: number;
  readonly drifterDestroyScore: number;
  readonly projectilePoolSize: number;
  readonly projectileSpeed: number;
  readonly projectileRadius: number;
  readonly projectileMaxDistanceZ: number;
  readonly fireCooldownMs: number;
}

const SIMULATION_CONFIG: SimulationConfig = {
  stages: [
    {
      fromScore: 0,
      forwardSpeed: 7,
      beamGapHeight: 4.29,
      beamSpawnIntervalMs: 4500,
      debrisSpawnIntervalMs: Infinity,
      debrisKinds: [],
    },
    {
      fromScore: 30,
      forwardSpeed: 10,
      beamGapHeight: 4.29,
      beamSpawnIntervalMs: 3500,
      debrisSpawnIntervalMs: 3000,
      debrisKinds: ["rock"],
    },
    {
      fromScore: 50,
      forwardSpeed: 14,
      beamGapHeight: 4.01,
      beamSpawnIntervalMs: 2500,
      debrisSpawnIntervalMs: 1800,
      debrisKinds: ["rock", "rock", "heavy"],
    },
    {
      fromScore: 80,
      forwardSpeed: 19,
      beamGapHeight: 3.73,
      beamSpawnIntervalMs: 1900,
      debrisSpawnIntervalMs: 1300,
      debrisKinds: ["rock", "rock", "heavy", "drifter"],
    },
    {
      fromScore: 120,
      forwardSpeed: 20,
      beamGapHeight: 3.45,
      beamSpawnIntervalMs: 1800,
      debrisSpawnIntervalMs: 1200,
      debrisKinds: ["rock", "heavy", "drifter"],
    },
    {
      fromScore: 400,
      forwardSpeed: 24,
      beamGapHeight: 2.75,
      beamSpawnIntervalMs: 1400,
      debrisSpawnIntervalMs: 900,
      debrisKinds: ["rock", "heavy", "drifter"],
    },
  ],
  corridorHeight: 13.5,
  eventHorizonY: -1.5,
  swirlHeight: 1.5,
  ceilingY: 12,
  shipStartY: 8,
  shipRadius: 0.55,
  gravity: -24,
  boostVelocity: 9.5,
  boostDurationMs: 180,
  boostReducedDurationMs: 100,
  eventHorizonDeathMs: 280,
  crashDeathMs: 600,
  reducedDeathMs: 190,
  skipDeathFromMs: 190,
  beamPoolSize: 8,
  beamWidth: 0.7,
  beamDepth: 1.2,
  beamGapMargin: 1.2,
  beamInitialSpawnDistance: 35,
  // Beyond debrisSpawnDistance plus clearance, so Debris always sees the Beams it must avoid.
  beamSpawnDistance: 84,
  // beamDepth / 2 + shipRadius: the Ship has just left the Beam.
  beamClearOffsetZ: 1.15,
  beamDespawnOffsetZ: 16,
  beamClearScore: 10,
  beamBreachScore: 5,
  beamBreachHits: 3,
  debrisPoolSize: 12,
  debrisRadius: 0.75,
  debrisVerticalMargin: 1.4,
  debrisBeamClearanceZ: 5,
  debrisInitialSpawnDistance: 44,
  debrisSpawnDistance: 72,
  debrisDespawnOffsetZ: 16,
  debrisDestroyScore: 5,
  heavyRadius: 1.15,
  heavyHits: 3,
  heavyDestroyScore: 10,
  drifterReach: 1.6,
  drifterPeriodMs: 2600,
  drifterDestroyScore: 10,
  projectilePoolSize: 8,
  projectileSpeed: 65,
  projectileRadius: 0.35,
  // What an upright phone shows ahead of the Ship, so nobody hits a target they cannot see.
  projectileMaxDistanceZ: 28,
  // 8 shots/s: faster than most people tap, so presses rarely get dropped.
  fireCooldownMs: 125,
};

export default SIMULATION_CONFIG;
