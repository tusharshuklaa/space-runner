import SIMULATION_CONFIG, { type SimulationConfig } from "./simulation-config";

interface DifficultyParams {
  readonly forwardSpeed: number;
  readonly beamGapHeight: number;
  readonly beamSpawnIntervalMs: number;
  readonly debrisSpawnIntervalMs: number;
}

const CEILING_SCORE = 400;
const MIN_SHIP_GAP_FACTOR = 2.2;
const MIN_SPAWN_INTERVAL_MS = 200;

export default function computeDifficulty(
  score: number,
  config: SimulationConfig = SIMULATION_CONFIG,
): DifficultyParams {
  const clampedScore = Number.isNaN(score) ? 0 : Math.min(CEILING_SCORE, Math.max(0, score));
  const t = clampedScore / CEILING_SCORE;
  // Quadratic ease-out: responsive early ramp that flattens smoothly into ceiling.
  const ease = 1 - (1 - t) * (1 - t);

  const ceilingSpeed = (config.forwardSpeed * 24) / 14;
  const ceilingGapHeight = Math.min(
    config.beamGapHeight,
    Math.max((config.beamGapHeight * 2.5) / 3, config.shipRadius * 2 * MIN_SHIP_GAP_FACTOR),
  );
  const ceilingBeamIntervalMs = Math.min(
    config.beamSpawnIntervalMs,
    Math.max(MIN_SPAWN_INTERVAL_MS, (config.beamSpawnIntervalMs * 1400) / 2500),
  );
  const ceilingDebrisIntervalMs = Math.min(
    config.debrisSpawnIntervalMs,
    Math.max(config.fireCooldownMs, (config.debrisSpawnIntervalMs * 900) / 1800),
  );

  return {
    forwardSpeed: config.forwardSpeed + (ceilingSpeed - config.forwardSpeed) * ease,
    beamGapHeight: config.beamGapHeight + (ceilingGapHeight - config.beamGapHeight) * ease,
    beamSpawnIntervalMs:
      config.beamSpawnIntervalMs + (ceilingBeamIntervalMs - config.beamSpawnIntervalMs) * ease,
    debrisSpawnIntervalMs:
      config.debrisSpawnIntervalMs +
      (ceilingDebrisIntervalMs - config.debrisSpawnIntervalMs) * ease,
  };
}
