import computeDifficulty from "./compute-difficulty";
import createBeamPool, { type BeamState } from "./create-beam-pool";
import createDebrisPool, { type DebrisState } from "./create-debris-pool";
import createProjectilePool, { type ProjectileState } from "./create-projectile-pool";
import SIMULATION_CONFIG, { type SimulationConfig } from "./simulation-config";

type RunPhase = "idle" | "playing" | "dying" | "gameover";
export type DeathCause = "eventHorizon" | "crash";

export interface BeamClearEvent {
  beamId: number;
  z: number;
  score: number;
  elapsedMs: number;
}

export interface DebrisDestroyedEvent {
  id: number;
  x: number;
  y: number;
  z: number;
  score: number;
  elapsedMs: number;
}

interface BeamParams {
  gapHeight?: number;
  spawnIntervalMs?: number;
}

interface DebrisParams {
  spawnIntervalMs?: number;
}

interface SimulationOptions {
  reducedMotion?: boolean;
  rng?: () => number;
  onBeamClear?: (event: BeamClearEvent) => void;
  onDebrisDestroyed?: (event: DebrisDestroyedEvent) => void;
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
  debris: readonly DebrisState[];
  projectiles: readonly ProjectileState[];
  lastBeamClear: BeamClearEvent | null;
  lastDebrisDestroyed: DebrisDestroyedEvent | null;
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
  fire: () => boolean;
  setReducedMotion: (enabled: boolean) => void;
  setBeamParams: (params: BeamParams) => void;
  setDebrisParams: (params: DebrisParams) => void;
  skipDeath: () => boolean;
  step: (dtSeconds: number) => void;
}

const freshState = (
  config: SimulationConfig,
  reducedMotion: boolean,
  beams: readonly BeamState[],
  debris: readonly DebrisState[],
  projectiles: readonly ProjectileState[],
): SimulationState => ({
  phase: "idle",
  paused: false,
  ship: { x: 0, y: config.shipStartY, z: 0, vy: 0 },
  score: 0,
  forwardSpeed: config.forwardSpeed,
  beams,
  debris,
  projectiles,
  lastBeamClear: null,
  lastDebrisDestroyed: null,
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
  const debrisPool = createDebrisPool(config.debrisPoolSize);
  const projectilePool = createProjectilePool(config.projectilePoolSize);
  let reducedMotion = options.reducedMotion ?? false;
  let beamGapHeight = config.beamGapHeight;
  let beamSpawnIntervalMs = config.beamSpawnIntervalMs;
  let beamSpawnTimerMs = 0;
  let debrisSpawnIntervalMs = config.debrisSpawnIntervalMs;
  let debrisSpawnTimerMs = 0;
  let fireCooldownRemainingMs = 0;
  let state = freshState(
    config,
    reducedMotion,
    beamPool.items,
    debrisPool.items,
    projectilePool.items,
  );

  const resolveSafeDebrisZ = (targetZ: number): number | null => {
    let candidateZ = targetZ;
    for (let attempt = 0; attempt <= beamPool.items.length; attempt++) {
      let shifted = false;
      for (const beam of beamPool.items) {
        if (!beam.active) continue;
        const minSeparation = beam.depth / 2 + config.debrisRadius + config.debrisBeamClearanceZ;
        if (Math.abs(candidateZ - beam.z) < minSeparation) {
          candidateZ = beam.z + minSeparation;
          shifted = true;
        }
      }
      if (!shifted) return candidateZ;
    }
    return null;
  };

  const spawnDebris = (distanceZ: number) => {
    if (debrisPool.items.length === 0) return;
    const safeZ = resolveSafeDebrisZ(state.ship.z + distanceZ);
    if (safeZ === null) return;
    const minY = config.eventHorizonY + config.debrisVerticalMargin;
    const maxY = Math.max(minY, config.ceilingY - config.debrisVerticalMargin);
    const roll = Math.min(0.999999999, Math.max(0, rng()));
    const y = minY + roll * (maxY - minY);
    debrisPool.acquire(0, y, safeZ, config.debrisRadius);
  };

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

  const applyDifficulty = () => {
    const difficulty = computeDifficulty(state.score, config);
    state.forwardSpeed = difficulty.forwardSpeed;
    beamGapHeight = difficulty.beamGapHeight;
    beamSpawnIntervalMs = difficulty.beamSpawnIntervalMs;
    debrisSpawnIntervalMs = difficulty.debrisSpawnIntervalMs;
  };

  const reset = () => {
    beamPool.reset();
    debrisPool.reset();
    projectilePool.reset();
    beamSpawnTimerMs = 0;
    debrisSpawnTimerMs = 0;
    fireCooldownRemainingMs = 0;
    state = freshState(
      config,
      reducedMotion,
      beamPool.items,
      debrisPool.items,
      projectilePool.items,
    );
    applyDifficulty();
  };

  const start = () => {
    beamPool.reset();
    debrisPool.reset();
    projectilePool.reset();
    beamSpawnTimerMs = 0;
    debrisSpawnTimerMs = 0;
    fireCooldownRemainingMs = 0;
    state = freshState(
      config,
      reducedMotion,
      beamPool.items,
      debrisPool.items,
      projectilePool.items,
    );
    applyDifficulty();
    state.phase = "playing";
    spawnBeam(config.beamInitialSpawnDistance);
    spawnDebris(config.debrisInitialSpawnDistance);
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

  const fire = (): boolean => {
    if (state.phase !== "playing" || state.paused) return false;
    if (fireCooldownRemainingMs > 1e-6) return false;
    const speed = Math.max(config.projectileSpeed, state.forwardSpeed + 1);
    const projectile = projectilePool.acquire(
      state.ship.x,
      state.ship.y,
      state.ship.z + config.shipRadius,
      speed,
      config.projectileRadius,
    );
    if (!projectile) return false;
    fireCooldownRemainingMs = config.fireCooldownMs;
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

  const setDebrisParams = (params: DebrisParams) => {
    if (params.spawnIntervalMs !== undefined && Number.isFinite(params.spawnIntervalMs)) {
      debrisSpawnIntervalMs = Math.max(200, params.spawnIntervalMs);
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

  const findProjectileDebrisHitTime = (
    projectile: ProjectileState,
    debris: DebrisState,
    dtSeconds: number,
  ): number | null => {
    const reach = projectile.radius + debris.radius;
    if (Math.abs(projectile.x - debris.x) > reach + 1e-9) return null;
    if (Math.abs(projectile.y - debris.y) > reach + 1e-9) return null;
    const tEnter = (debris.z - reach - projectile.z) / projectile.speed;
    const tExit = (debris.z + reach - projectile.z) / projectile.speed;
    if (tExit < -1e-9 || tEnter > dtSeconds + 1e-9) return null;
    return Math.max(0, tEnter);
  };

  const earliestProjectileHitForDebris = (
    debris: DebrisState,
    dtSeconds: number,
  ): number | null => {
    let earliest: number | null = null;
    for (const projectile of projectilePool.items) {
      if (!projectile.active) continue;
      const tHit = findProjectileDebrisHitTime(projectile, debris, dtSeconds);
      if (tHit !== null && (earliest === null || tHit < earliest)) {
        earliest = tHit;
      }
    }
    return earliest;
  };

  const findDebrisCrashTime = (dtSeconds: number): number | null => {
    const { ship } = state;
    const speed = state.forwardSpeed;
    if (speed <= 0) return null;

    let earliest: number | null = null;
    for (const debris of debrisPool.items) {
      if (!debris.active) continue;
      const reach = config.shipRadius + debris.radius;
      if (Math.abs(ship.x - debris.x) > reach + 1e-9) continue;
      const t0 = Math.max(0, (debris.z - reach - ship.z) / speed);
      const t1 = Math.min(dtSeconds, (debris.z + reach - ship.z) / speed);
      if (t0 > t1 + 1e-9) continue;

      const tPeak = config.gravity < 0 ? -ship.vy / config.gravity : -1;
      const samples = tPeak > t0 && tPeak < t1 ? [t0, tPeak, t1] : [t0, t1];
      let shipHit: number | null = null;
      for (const sampleT of samples) {
        if (Math.abs(shipYAt(ship.y, ship.vy, sampleT) - debris.y) <= reach + 1e-9) {
          shipHit = sampleT;
          break;
        }
      }
      if (shipHit === null) continue;

      // A projectile that destroys this Debris at or before contact saves the Ship.
      const projHit = earliestProjectileHitForDebris(debris, dtSeconds);
      if (projHit !== null && projHit <= shipHit + 1e-9) continue;

      if (earliest === null || shipHit < earliest) earliest = shipHit;
    }
    return earliest;
  };

  const resolveProjectiles = (dtSeconds: number, maxHitTime: number, advanceSurvivors: boolean) => {
    const { ship } = state;
    for (const projectile of projectilePool.items) {
      if (!projectile.active) continue;
      let hitDebris: DebrisState | null = null;
      let hitT = Infinity;

      for (const debris of debrisPool.items) {
        if (!debris.active) continue;
        const tHit = findProjectileDebrisHitTime(projectile, debris, dtSeconds);
        if (tHit !== null && tHit <= maxHitTime + 1e-9 && tHit < hitT) {
          hitT = tHit;
          hitDebris = debris;
        }
      }

      if (hitDebris) {
        state.score += config.debrisDestroyScore;
        applyDifficulty();
        const event: DebrisDestroyedEvent = {
          id: hitDebris.id,
          x: hitDebris.x,
          y: hitDebris.y,
          z: hitDebris.z,
          score: state.score,
          elapsedMs: state.elapsedMs + hitT * 1000,
        };
        debrisPool.release(hitDebris);
        projectilePool.release(projectile);
        state.lastDebrisDestroyed = event;
        options.onDebrisDestroyed?.(event);
        continue;
      }

      if (advanceSurvivors) {
        projectile.z += projectile.speed * dtSeconds;
        if (projectile.z > ship.z + config.projectileMaxDistanceZ) {
          projectilePool.release(projectile);
        }
      }
    }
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
    const debrisHit = findDebrisCrashTime(dtSeconds);
    const solidHit =
      beamHit !== null && debrisHit !== null
        ? Math.min(beamHit, debrisHit)
        : (beamHit ?? debrisHit);

    if (horizonHit !== null || solidHit !== null) {
      const crashHit = solidHit !== null && (horizonHit === null || solidHit <= horizonHit);
      const tHit = crashHit ? solidHit! : horizonHit!;
      resolveProjectiles(dtSeconds, tHit, false);
      enterDeath(crashHit ? "crash" : "eventHorizon", tHit, dtSeconds);
      return;
    }

    // Integrate this step with pre-hit speed so mid-step Debris scores do not speed up the whole step retroactively.
    const stepSpeed = state.forwardSpeed;
    resolveProjectiles(dtSeconds, dtSeconds, true);

    const { ship } = state;
    const nextY = ship.y + ship.vy * dtSeconds + 0.5 * config.gravity * dtSeconds * dtSeconds;
    const nextVy = ship.vy + config.gravity * dtSeconds;
    const nextZ = ship.z + stepSpeed * dtSeconds;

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
        applyDifficulty();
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

    for (const debris of debrisPool.items) {
      if (debris.active && debris.z < ship.z - config.debrisDespawnOffsetZ) {
        debrisPool.release(debris);
      }
    }

    fireCooldownRemainingMs = Math.max(0, fireCooldownRemainingMs - dtMs);

    beamSpawnTimerMs += dtMs;
    while (beamSpawnTimerMs + 1e-6 >= beamSpawnIntervalMs) {
      beamSpawnTimerMs -= beamSpawnIntervalMs;
      spawnBeam(config.beamSpawnDistance);
    }

    debrisSpawnTimerMs += dtMs;
    while (debrisSpawnTimerMs + 1e-6 >= debrisSpawnIntervalMs) {
      debrisSpawnTimerMs -= debrisSpawnIntervalMs;
      spawnDebris(config.debrisSpawnDistance);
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
    fire,
    setReducedMotion,
    setBeamParams,
    setDebrisParams,
    skipDeath,
    step,
  };
}
