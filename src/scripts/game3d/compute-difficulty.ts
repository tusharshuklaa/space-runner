import SIMULATION_CONFIG, { type Stage } from "./simulation-config";

const blend = (from: number, to: number, t: number): number =>
  Number.isFinite(from) ? from + (to - from) * t : from;

export default function computeDifficulty(
  score: number,
  stages: readonly Stage[] = SIMULATION_CONFIG.stages,
): Stage {
  const reached = stages.filter((stage) => stage.fromScore <= score).length;
  const current = stages[Math.max(0, reached - 1)];
  const next = stages[reached];
  if (reached === 0 || !next) return current;

  const t = (score - current.fromScore) / (next.fromScore - current.fromScore);
  return {
    ...current,
    forwardSpeed: blend(current.forwardSpeed, next.forwardSpeed, t),
    beamGapHeight: blend(current.beamGapHeight, next.beamGapHeight, t),
    beamSpawnIntervalMs: blend(current.beamSpawnIntervalMs, next.beamSpawnIntervalMs, t),
    debrisSpawnIntervalMs: blend(current.debrisSpawnIntervalMs, next.debrisSpawnIntervalMs, t),
  };
}
