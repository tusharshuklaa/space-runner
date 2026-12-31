export interface SimulationConfig {
  readonly corridorWidth: number;
  readonly corridorHeight: number;
  readonly eventHorizonY: number;
  readonly ceilingY: number;
  readonly shipStartY: number;
  readonly shipRadius: number;
  readonly forwardSpeed: number;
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
  readonly beamGapHeight: number;
  readonly beamGapMargin: number;
  readonly beamInitialSpawnDistance: number;
  readonly beamSpawnDistance: number;
  readonly beamSpawnIntervalMs: number;
  // Z offset behind Ship where a cleared Beam awards +10 (use 15 to match camera Z pass).
  readonly beamClearOffsetZ: number;
  readonly beamDespawnOffsetZ: number;
  readonly beamClearScore: number;
}

const SIMULATION_CONFIG: SimulationConfig = {
  corridorWidth: 10,
  corridorHeight: 12,
  eventHorizonY: 0,
  ceilingY: 12,
  shipStartY: 4.5,
  shipRadius: 0.55,
  forwardSpeed: 14,
  gravity: -24,
  boostVelocity: 9.5,
  boostDurationMs: 180,
  boostReducedDurationMs: 100,
  eventHorizonDeathMs: 280,
  crashDeathMs: 600,
  reducedDeathMs: 190,
  skipDeathFromMs: 190,
  beamPoolSize: 8,
  beamWidth: 10,
  beamDepth: 1.2,
  beamGapHeight: 3, // 25% of corridorHeight (12).
  beamGapMargin: 1.2,
  beamInitialSpawnDistance: 56,
  beamSpawnDistance: 70,
  beamSpawnIntervalMs: 2500,
  beamClearOffsetZ: 1.5,
  beamDespawnOffsetZ: 16,
  beamClearScore: 10,
};

export default SIMULATION_CONFIG;
