import createBeamPool, { type BeamState } from "./create-beam-pool";
import SIMULATION_CONFIG, { type SimulationConfig } from "./simulation-config";

type RunPhase = "idle" | "playing" | "dying" | "gameover";
export type DeathCause = "eventHorizon" | "crash";

export interface BeamClearEvent {
  beamId: number;
  z: number;
  score: number;
  elapsedMs: number;
}

interface BeamParams {
  gapHeight?: number;
  spawnIntervalMs?: number;
}

interface SimulationOptions {
  reducedMotion?: boolean;
  rng?: () => number;
  onBeamClear?: (event: BeamClearEvent) => void;
}

interface ShipState {
  x: number;
  y: number;
  z: number;
  vy: number;
}

export interface SimulationState {
  phase: RunPhase;
  paused: boolean;
  ship: ShipState;
  score: number;
  forwardSpeed: number;
  beams: readonly BeamState[];
  lastBeamClear: BeamClearEvent | null;
  deathCause: DeathCause | null;
  deathStartY: number;
  deathElapsedMs: number;
  boostActive: boolean;
  boostElapsedMs: number;
  reducedMotion: boolean;
  elapsedMs: number;
}

export interface Simulation {
  getState: () => Readonly<SimulationState>;
  isPaused: () => boolean;
  setPaused: (paused: boolean) => boolean;
  start: () => void;
  reset: () => void;
  boost: () => boolean;
  setReducedMotion: (enabled: boolean) => void;
  setBeamParams: (params: BeamParams) => void;
  skipDeath: () => boolean;
  step: (dtSeconds: number) => void;
}

const freshState = (
  config: SimulationConfig,
  reducedMotion: boolean,
  beams: readonly BeamState[],
): SimulationState => ({
  phase: "idle",
  paused: false,
  ship: { x: 0, y: config.shipStartY, z: 0, vy: 0 },
  score: 0,
  forwardSpeed: config.forwardSpeed,
  beams,
  lastBeamClear: null,
  deathCause: null,
  deathStartY: config.shipStartY,
  deathElapsedMs: 0,
  boostActive: false,
  boostElapsedMs: 0,
  reducedMotion,
  elapsedMs: 0,
});

export default function createSimulation(
  overrides: Partial<SimulationConfig> = {},
  options: SimulationOptions = {},
): Simulation {
  const config: SimulationConfig = { ...SIMULATION_CONFIG, ...overrides };
  const rng = options.rng ?? Math.random;
  const beamPool = createBeamPool(config.beamPoolSize);
  let reducedMotion = options.reducedMotion ?? false;
  let beamGapHeight = config.beamGapHeight;
  let beamSpawnIntervalMs = config.beamSpawnIntervalMs;
  let beamSpawnTimerMs = 0;
  let state = freshState(config, reducedMotion, beamPool.items);

  const spawnBeam = (distanceZ: number) => {
    const minBottom = config.eventHorizonY + config.beamGapMargin;
    const maxBottom = Math.max(minBottom, config.ceilingY - config.beamGapMargin - beamGapHeight);
    const roll = Math.min(0.999999999, Math.max(0, rng()));
    const gapBottom = minBottom + roll * (maxBottom - minBottom);
    beamPool.acquire(
      state.ship.z + distanceZ,
      config.beamWidth,
      config.beamDepth,
      gapBottom,
      gapBottom + beamGapHeight,
    );
  };

  const reset = () => {
    beamPool.reset();
    beamSpawnTimerMs = 0;
    state = freshState(config, reducedMotion, beamPool.items);
  };

  const start = () => {
    beamPool.reset();
    beamSpawnTimerMs = 0;
    state = freshState(config, reducedMotion, beamPool.items);
    state.phase = "playing";
    spawnBeam(config.beamInitialSpawnDistance);
  };

  const setPaused = (paused: boolean): boolean => {
    if (paused) {
      if (state.phase !== "playing" || state.paused) return false;
      state.paused = true;
      return true;
    }
    if (!state.paused) return false;
    state.paused = false;
    return true;
  };

  const boost = (): boolean => {
    if (state.phase !== "playing" || state.paused) return false;
    state.ship.vy = config.boostVelocity;
    state.boostActive = true;
    state.boostElapsedMs = 0;
    return true;
  };

  const setReducedMotion = (enabled: boolean) => {
    reducedMotion = enabled;
    state.reducedMotion = enabled;
  };

  const setBeamParams = (params: BeamParams) => {
    if (params.gapHeight !== undefined && Number.isFinite(params.gapHeight)) {
      const maxGap = Math.max(
        config.shipRadius * 2,
        config.ceilingY - config.eventHorizonY - config.beamGapMargin * 2,
      );
      beamGapHeight = Math.min(maxGap, Math.max(config.shipRadius * 2, params.gapHeight));
    }
    if (params.spawnIntervalMs !== undefined && Number.isFinite(params.spawnIntervalMs)) {
      beamSpawnIntervalMs = Math.max(200, params.spawnIntervalMs);
    }
  };

  const skipDeath = (): boolean => {
    if (state.phase !== "dying") return false;
    if (state.deathElapsedMs + 1e-6 < config.skipDeathFromMs) return false;
    state.phase = "gameover";
    return true;
  };

  const deathDurationMs = () => {
    if (state.reducedMotion) return config.reducedDeathMs;
    return state.deathCause === "crash" ? config.crashDeathMs : config.eventHorizonDeathMs;
  };

  const advanceDeath = (dtMs: number) => {
    state.deathElapsedMs += dtMs;
    // Small epsilon absorbs binary float accumulation (e.g. 0.279 + 0.001 = 0.27999999999999997).
    if (state.deathElapsedMs + 1e-6 >= deathDurationMs()) {
      state.phase = "gameover";
    }
  };

  const shipYAt = (y0: number, vy0: number, t: number): number =>
    Math.min(config.ceilingY, y0 + vy0 * t + 0.5 * config.gravity * t * t);

  const eventHorizonHitTime = (dtSeconds: number): number | null => {
    const { ship } = state;
    const distance = ship.y - config.eventHorizonY;
    const nextY = ship.y + ship.vy * dtSeconds + 0.5 * config.gravity * dtSeconds * dtSeconds;
    if (nextY > config.eventHorizonY + 1e-9) return null;
    // Solve y + vy * t + 0.5 * g * t^2 = eventHorizonY for t >= 0 (g < 0).
    const discriminant = ship.vy * ship.vy - 2 * config.gravity * distance;
    return config.gravity < 0 && discriminant >= 0 && distance > 0
      ? Math.min(dtSeconds, Math.max(0, (-ship.vy - Math.sqrt(discriminant)) / config.gravity))
      : 0;
  };

  const findBeamCrashTime = (dtSeconds: number): number | null => {
    const { ship } = state;
    const speed = state.forwardSpeed;
    const r = config.shipRadius;
    if (speed <= 0) return null;

    let earliest: number | null = null;
    for (const beam of beamPool.items) {
      if (!beam.active) continue;
      const halfDepth = beam.depth / 2;
      const t0 = Math.max(0, (beam.z - halfDepth - r - ship.z) / speed);
      const t1 = Math.min(dtSeconds, (beam.z + halfDepth + r - ship.z) / speed);
      if (t0 >= t1) continue;

      const safeMin = beam.gapBottom + r;
      const safeMax = beam.gapTop - r;
      const tPeak = config.gravity < 0 ? -ship.vy / config.gravity : -1;
      const samples = tPeak > t0 && tPeak < t1 ? [t0, tPeak, t1] : [t0, t1];
      for (const sampleT of samples) {
        const y = shipYAt(ship.y, ship.vy, sampleT);
        if (y < safeMin - 1e-9 || y > safeMax + 1e-9) {
          if (earliest === null || sampleT < earliest) earliest = sampleT;
          break;
        }
      }
    }
    return earliest;
  };

  const enterDeath = (cause: DeathCause, tHit: number, dtSeconds: number) => {
    const { ship } = state;
    const remainingMs = Math.max(0, (dtSeconds - tHit) * 1000);
    ship.z += state.forwardSpeed * tHit;
    ship.y =
      cause === "eventHorizon"
        ? config.eventHorizonY
        : Math.max(config.eventHorizonY, shipYAt(ship.y, ship.vy, tHit));
    ship.vy = 0;
    state.elapsedMs += tHit * 1000;
    state.boostActive = false;
    state.phase = "dying";
    state.deathCause = cause;
    state.deathStartY = ship.y;
    state.deathElapsedMs = 0;

    if (remainingMs > 0) {
      advanceDeath(remainingMs);
    }
  };

  const step = (dtSeconds: number) => {
    if (!Number.isFinite(dtSeconds) || dtSeconds <= 0 || state.paused) return;

    const dtMs = dtSeconds * 1000;
    if (state.phase === "dying") {
      advanceDeath(dtMs);
      return;
    }
    if (state.phase !== "playing") return;

    const horizonHit = eventHorizonHitTime(dtSeconds);
    const beamHit = findBeamCrashTime(dtSeconds);
    if (horizonHit !== null || beamHit !== null) {
      if (beamHit !== null && (horizonHit === null || beamHit <= horizonHit)) {
        enterDeath("crash", beamHit, dtSeconds);
      } else {
        enterDeath("eventHorizon", horizonHit!, dtSeconds);
      }
      return;
    }

    const { ship } = state;
    const nextY = ship.y + ship.vy * dtSeconds + 0.5 * config.gravity * dtSeconds * dtSeconds;
    const nextVy = ship.vy + config.gravity * dtSeconds;
    const nextZ = ship.z + state.forwardSpeed * dtSeconds;

    if (nextY > config.ceilingY) {
      ship.y = config.ceilingY;
      ship.vy = Math.min(nextVy, 0);
    } else {
      ship.y = nextY;
      ship.vy = nextVy;
    }

    ship.z = nextZ;
    state.elapsedMs += dtMs;

    for (const beam of beamPool.items) {
      if (!beam.active) continue;
      if (!beam.cleared && beam.z + 1e-9 < ship.z - config.beamClearOffsetZ) {
        beam.cleared = true;
        state.score += config.beamClearScore;
        const event: BeamClearEvent = {
          beamId: beam.id,
          z: beam.z,
          score: state.score,
          elapsedMs: state.elapsedMs,
        };
        state.lastBeamClear = event;
        options.onBeamClear?.(event);
      }
      if (beam.z < ship.z - config.beamDespawnOffsetZ) {
        beamPool.release(beam);
      }
    }

    beamSpawnTimerMs += dtMs;
    while (beamSpawnTimerMs + 1e-6 >= beamSpawnIntervalMs) {
      beamSpawnTimerMs -= beamSpawnIntervalMs;
      spawnBeam(config.beamSpawnDistance);
    }

    if (state.boostActive) {
      state.boostElapsedMs += dtMs;
      const boostDurationMs = state.reducedMotion
        ? config.boostReducedDurationMs
        : config.boostDurationMs;
      if (state.boostElapsedMs >= boostDurationMs) {
        state.boostActive = false;
      }
    }
  };

  return {
    getState: () => state,
    isPaused: () => state.paused,
    setPaused,
    start,
    reset,
    boost,
    setReducedMotion,
    setBeamParams,
    skipDeath,
    step,
  };
}
