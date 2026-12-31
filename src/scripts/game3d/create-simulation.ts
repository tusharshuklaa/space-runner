import computeDifficulty from "./compute-difficulty";
import createBeamPool, { type BeamState } from "./create-beam-pool";
import createDebrisPool, { type DebrisState } from "./create-debris-pool";
import createProjectilePool, { type ProjectileState } from "./create-projectile-pool";
import findBeamBlock from "./find-beam-block";
import SIMULATION_CONFIG, { type DebrisKind, type SimulationConfig } from "./simulation-config";

type RunPhase = "idle" | "countdown" | "playing" | "dying" | "gameover";
export type DeathCause = "eventHorizon" | "crash";

export interface BeamClearEvent {
  beamId: number;
  z: number;
  points: number;
  score: number;
  elapsedMs: number;
}

export interface DebrisDestroyedEvent {
  id: number;
  kind: DebrisKind;
  x: number;
  y: number;
  z: number;
  radius: number;
  points: number;
  score: number;
  elapsedMs: number;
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
  countdownMs: number;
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
  start: (countdownSeconds?: number) => void;
  reset: () => void;
  boost: () => boolean;
  fire: () => boolean;
  setReducedMotion: (enabled: boolean) => void;
  skipDeath: (force?: boolean) => boolean;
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
  countdownMs: 0,
  paused: false,
  ship: { x: 0, y: config.shipStartY, z: 0, vy: 0 },
  score: 0,
  forwardSpeed: computeDifficulty(0, config.stages).forwardSpeed,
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
  let nextBeamZ = 0;
  let nextDebrisZ = 0;
  let fireCooldownRemainingMs = 0;
  let state = freshState(
    config,
    reducedMotion,
    beamPool.items,
    debrisPool.items,
    projectilePool.items,
  );

  const random = () => Math.min(0.999999999, Math.max(0, rng()));
  const hazardFloorY = config.eventHorizonY + config.swirlHeight;

  const resolveSafeDebrisZ = (targetZ: number, radius: number): number | null => {
    let candidateZ = targetZ;
    for (let attempt = 0; attempt <= beamPool.items.length; attempt++) {
      let shifted = false;
      for (const beam of beamPool.items) {
        if (!beam.active) continue;
        const minSeparation = beam.depth / 2 + radius + config.debrisBeamClearanceZ;
        if (Math.abs(candidateZ - beam.z) < minSeparation - 1e-9) {
          candidateZ = beam.z + minSeparation;
          shifted = true;
        }
      }
      if (!shifted) return candidateZ;
    }
    return null;
  };

  // Difficulty the player will have reached on arrival, since hazards spawn several Beams ahead.
  const difficultyAt = (z: number) => {
    const beamsBefore = beamPool.items.filter((b) => b.active && !b.cleared && b.z < z).length;
    return computeDifficulty(state.score + beamsBefore * config.beamClearScore, config.stages);
  };

  const spawnDebris = (targetZ: number, kinds: readonly DebrisKind[]): number => {
    const y01 = random();
    const kind = kinds.length > 1 ? kinds[Math.floor(random() * kinds.length)] : kinds[0];
    const radius = kind === "heavy" ? config.heavyRadius : config.debrisRadius;
    const safeZ = resolveSafeDebrisZ(targetZ, radius);
    if (safeZ === null) return targetZ;
    const margin =
      config.debrisVerticalMargin +
      (radius - config.debrisRadius) +
      (kind === "drifter" ? config.drifterReach : 0);
    const minY = hazardFloorY + margin;
    const maxY = Math.max(minY, config.ceilingY - margin);
    debrisPool.acquire(0, minY + y01 * (maxY - minY), safeZ, radius, kind);
    return safeZ;
  };

  const spawnBeam = (z: number, gapHeight: number) => {
    const minBottom = hazardFloorY + config.beamGapMargin;
    const maxBottom = Math.max(minBottom, config.ceilingY - config.beamGapMargin - gapHeight);
    const gapBottom = minBottom + random() * (maxBottom - minBottom);
    beamPool.acquire(z, config.beamWidth, config.beamDepth, gapBottom, gapBottom + gapHeight);
  };

  const spawnDue = () => {
    while (nextBeamZ <= state.ship.z + config.beamSpawnDistance + 1e-6) {
      const { beamGapHeight, forwardSpeed, beamSpawnIntervalMs } = difficultyAt(nextBeamZ);
      spawnBeam(nextBeamZ, beamGapHeight);
      nextBeamZ += (forwardSpeed * beamSpawnIntervalMs) / 1000;
    }
    if (debrisPool.items.length === 0) return;
    const debrisHorizonZ = state.ship.z + config.debrisSpawnDistance;
    while (nextDebrisZ <= debrisHorizonZ + 1e-6) {
      const { debrisKinds, forwardSpeed, debrisSpawnIntervalMs } = difficultyAt(nextDebrisZ);
      if (debrisSpawnIntervalMs === Infinity) {
        nextDebrisZ = debrisHorizonZ;
        return;
      }
      nextDebrisZ =
        spawnDebris(nextDebrisZ, debrisKinds) + (forwardSpeed * debrisSpawnIntervalMs) / 1000;
    }
  };

  const applyDifficulty = () => {
    state.forwardSpeed = computeDifficulty(state.score, config.stages).forwardSpeed;
  };

  const reset = () => {
    beamPool.reset();
    debrisPool.reset();
    projectilePool.reset();
    nextBeamZ = config.beamInitialSpawnDistance;
    nextDebrisZ = config.debrisInitialSpawnDistance;
    fireCooldownRemainingMs = 0;
    state = freshState(
      config,
      reducedMotion,
      beamPool.items,
      debrisPool.items,
      projectilePool.items,
    );
  };

  const start = (countdownSeconds = 0) => {
    reset();
    state.countdownMs = countdownSeconds * 1000;
    state.phase = state.countdownMs > 0 ? "countdown" : "playing";
    spawnDue();
  };

  const setPaused = (paused: boolean): boolean => {
    if (paused) {
      if ((state.phase !== "playing" && state.phase !== "countdown") || state.paused) return false;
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

  const skipDeath = (force = false): boolean => {
    if (state.phase !== "dying") return false;
    if (!force && state.deathElapsedMs + 1e-6 < config.skipDeathFromMs) return false;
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

  // A Breach beside the Gap joins it into one taller opening.
  const openingsOf = ({ gapBottom, gapTop, breach }: BeamState) => {
    const gap = { bottom: gapBottom, top: gapTop };
    if (!breach) return [gap];
    if (Math.abs(breach.index) > 1) return [gap, breach];
    return [{ bottom: Math.min(gapBottom, breach.bottom), top: Math.max(gapTop, breach.top) }];
  };

  const crackBeam = (beam: BeamState, y: number) => {
    if (beam.breach) return;
    const hit = findBeamBlock(beam, y);
    const shipFits =
      Math.abs(hit.index) === 1 ||
      (hit.bottom >= hazardFloorY && hit.top <= config.ceilingY + config.shipRadius);
    if (!shipFits) return;
    let block = beam.cracks.find((crack) => crack.index === hit.index);
    if (!block) {
      block = hit;
      beam.cracks.push(block);
    }
    block.hits++;
    if (block.hits >= config.beamBreachHits) {
      beam.breach = block;
      beam.cracks = [];
    }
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
      if (t0 > t1 + 1e-9) continue;

      const tPeak = config.gravity < 0 ? -ship.vy / config.gravity : -1;
      const samples = tPeak > t0 && tPeak < t1 ? [t0, tPeak, t1] : [t0, t1];
      const exits: number[] = [];
      const openings = openingsOf(beam);
      for (const { bottom, top } of openings) {
        const exit = samples.find((sampleT) => {
          const y = shipYAt(ship.y, ship.vy, sampleT);
          return y < bottom + r - 1e-9 || y > top - r + 1e-9;
        });
        if (exit !== undefined) exits.push(exit);
      }
      // One opening must hold the Ship for the whole step.
      if (exits.length < openings.length) continue;
      const crash = Math.max(...exits);
      if (earliest === null || crash < earliest) earliest = crash;
    }
    return earliest;
  };

  const solveQuadraticEntryTime = (
    y0: number,
    vy0: number,
    gravity: number,
    target: number,
    t0: number,
    t1: number,
  ): number | null => {
    if (gravity === 0) {
      if (vy0 === 0) return null;
      const t = (target - y0) / vy0;
      return t >= t0 - 1e-9 && t <= t1 + 1e-9 ? Math.min(t1, Math.max(t0, t)) : null;
    }
    const discriminant = vy0 * vy0 - 2 * gravity * (y0 - target);
    if (discriminant < 0) return null;
    const sqrtD = Math.sqrt(discriminant);
    const rA = (-vy0 - sqrtD) / gravity;
    const rB = (-vy0 + sqrtD) / gravity;
    const loRoot = Math.min(rA, rB);
    const hiRoot = Math.max(rA, rB);
    if (loRoot >= t0 - 1e-9 && loRoot <= t1 + 1e-9) return Math.min(t1, Math.max(t0, loRoot));
    if (hiRoot >= t0 - 1e-9 && hiRoot <= t1 + 1e-9) return Math.min(t1, Math.max(t0, hiRoot));
    return null;
  };

  const hitsToDestroy = ({ kind }: DebrisState) => (kind === "heavy" ? config.heavyHits : 1);

  const scoreFor = ({ kind }: DebrisState) => {
    if (kind === "heavy") return config.heavyDestroyScore;
    return kind === "drifter" ? config.drifterDestroyScore : config.debrisDestroyScore;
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

  const findProjectileBeamHitTime = (
    projectile: ProjectileState,
    beam: BeamState,
    dtSeconds: number,
  ): number | null => {
    const reach = beam.depth / 2;
    const tEnter = (beam.z - reach - projectile.radius - projectile.z) / projectile.speed;
    const tExit = (beam.z + reach - projectile.z) / projectile.speed;
    if (tExit < 0 || tEnter > dtSeconds + 1e-9) return null;
    const { y } = projectile;
    if (openingsOf(beam).some(({ bottom, top }) => y >= bottom && y <= top)) return null;
    return Math.max(0, tEnter);
  };

  interface PlannedProjectileHit {
    projectile: ProjectileState;
    target: { debris: DebrisState } | { beam: BeamState };
    t: number;
  }

  // Chronologically match each projectile to its first target so one shot cannot hit two.
  const planProjectileHits = (
    dtSeconds: number,
  ): { hits: PlannedProjectileHit[]; destroyedAt: Map<number, number> } => {
    const candidates: PlannedProjectileHit[] = [];
    for (const projectile of projectilePool.items) {
      if (!projectile.active) continue;
      for (const debris of debrisPool.items) {
        if (!debris.active) continue;
        const t = findProjectileDebrisHitTime(projectile, debris, dtSeconds);
        if (t !== null) candidates.push({ projectile, target: { debris }, t });
      }
      for (const beam of beamPool.items) {
        if (!beam.active) continue;
        const t = findProjectileBeamHitTime(projectile, beam, dtSeconds);
        if (t !== null) candidates.push({ projectile, target: { beam }, t });
      }
    }
    candidates.sort((a, b) => a.t - b.t || a.projectile.id - b.projectile.id);

    const usedProjectiles = new Set<number>();
    const hitsTaken = new Map<number, number>();
    const destroyedAt = new Map<number, number>();
    const hits: PlannedProjectileHit[] = [];
    for (const candidate of candidates) {
      const { projectile, target, t } = candidate;
      if (usedProjectiles.has(projectile.id)) continue;
      if ("debris" in target) {
        const { debris } = target;
        if (destroyedAt.has(debris.id)) continue;
        const taken = (hitsTaken.get(debris.id) ?? debris.hitsTaken) + 1;
        hitsTaken.set(debris.id, taken);
        if (taken >= hitsToDestroy(debris)) destroyedAt.set(debris.id, t);
      }
      usedProjectiles.add(projectile.id);
      hits.push(candidate);
    }
    return { hits, destroyedAt };
  };

  const findDebrisCrashTime = (
    dtSeconds: number,
    destroyedAt: Map<number, number>,
  ): number | null => {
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

      const lo = debris.y - reach - 1e-9;
      const hi = debris.y + reach + 1e-9;
      if (config.ceilingY < lo) continue;

      const yStart = shipYAt(ship.y, ship.vy, t0);
      let shipHit: number | null = null;
      if (yStart >= lo && yStart <= hi) {
        shipHit = t0;
      } else if (yStart < lo) {
        shipHit = solveQuadraticEntryTime(ship.y, ship.vy, config.gravity, lo, t0, t1);
      } else {
        shipHit = solveQuadraticEntryTime(ship.y, ship.vy, config.gravity, hi, t0, t1);
      }
      if (shipHit === null) continue;

      // A projectile that destroys this Debris at or before contact saves the Ship.
      const projHit = destroyedAt.get(debris.id);
      if (projHit !== undefined && projHit <= shipHit + 1e-9) continue;

      if (earliest === null || shipHit < earliest) earliest = shipHit;
    }
    return earliest;
  };

  const applyProjectileHits = (
    hits: readonly PlannedProjectileHit[],
    dtSeconds: number,
    maxHitTime: number,
    advanceSurvivors: boolean,
  ) => {
    const { ship } = state;
    for (const { projectile, target, t } of hits) {
      if (t > maxHitTime + 1e-9) continue;
      projectilePool.release(projectile);
      if ("beam" in target) {
        crackBeam(target.beam, projectile.y);
        continue;
      }
      const { debris } = target;
      debris.hitsTaken++;
      if (debris.hitsTaken < hitsToDestroy(debris)) continue;
      const points = scoreFor(debris);
      state.score += points;
      applyDifficulty();
      const event: DebrisDestroyedEvent = {
        id: debris.id,
        kind: debris.kind,
        x: debris.x,
        y: debris.y,
        z: debris.z,
        radius: debris.radius,
        points,
        score: state.score,
        elapsedMs: state.elapsedMs + t * 1000,
      };
      debrisPool.release(debris);
      state.lastDebrisDestroyed = event;
      options.onDebrisDestroyed?.(event);
    }

    if (!advanceSurvivors) return;
    for (const projectile of projectilePool.items) {
      if (!projectile.active) continue;
      projectile.z += projectile.speed * dtSeconds;
      if (projectile.z > ship.z + config.projectileMaxDistanceZ) {
        projectilePool.release(projectile);
      }
    }
  };

  const enterDeath = (cause: DeathCause, tHit: number, dtSeconds: number, stepSpeed: number) => {
    const { ship } = state;
    const remainingMs = Math.max(0, (dtSeconds - tHit) * 1000);
    ship.z += stepSpeed * tHit;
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
    if (state.phase === "countdown") {
      state.countdownMs -= dtMs;
      if (state.countdownMs <= 1e-6) {
        state.countdownMs = 0;
        state.phase = "playing";
      }
      return;
    }
    if (state.phase === "dying") {
      advanceDeath(dtMs);
      return;
    }
    if (state.phase !== "playing") return;

    // Integrate this step with pre-hit speed so mid-step Debris scores do not speed up the whole step retroactively.
    const stepSpeed = state.forwardSpeed;
    const { hits: projectileHits, destroyedAt } = planProjectileHits(dtSeconds);
    const horizonHit = eventHorizonHitTime(dtSeconds);
    const beamHit = findBeamCrashTime(dtSeconds);
    const debrisHit = findDebrisCrashTime(dtSeconds, destroyedAt);
    const solidHit =
      beamHit !== null && debrisHit !== null
        ? Math.min(beamHit, debrisHit)
        : (beamHit ?? debrisHit);

    if (horizonHit !== null || solidHit !== null) {
      const crashHit = solidHit !== null && (horizonHit === null || solidHit <= horizonHit);
      const tHit = crashHit ? solidHit! : horizonHit!;
      applyProjectileHits(projectileHits, dtSeconds, tHit, false);
      enterDeath(crashHit ? "crash" : "eventHorizon", tHit, dtSeconds, stepSpeed);
      return;
    }

    applyProjectileHits(projectileHits, dtSeconds, dtSeconds, true);

    const { ship } = state;
    const { y: startY, vy: startVy, z: startZ } = ship;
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
      if (beam.z > startZ && beam.z <= nextZ) {
        const y = shipYAt(startY, startVy, (beam.z - startZ) / stepSpeed);
        beam.passedOutsideGap = y < beam.gapBottom || y > beam.gapTop;
      }
      if (!beam.cleared && beam.z <= ship.z - config.beamClearOffsetZ + 1e-9) {
        beam.cleared = true;
        const points = beam.passedOutsideGap ? config.beamBreachScore : config.beamClearScore;
        state.score += points;
        applyDifficulty();
        const event: BeamClearEvent = {
          beamId: beam.id,
          z: beam.z,
          points,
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
      if (!debris.active) continue;
      if (debris.kind === "drifter") {
        // shortcut: holds still within a step, off by 0.4 units at worst; sub-step if frames exceed 100ms.
        const angle = (state.elapsedMs / config.drifterPeriodMs) * 2 * Math.PI + debris.id;
        debris.y = debris.baseY + config.drifterReach * Math.sin(angle);
      }
      if (debris.z < ship.z - config.debrisDespawnOffsetZ) {
        debrisPool.release(debris);
      }
    }

    fireCooldownRemainingMs = Math.max(0, fireCooldownRemainingMs - dtMs);
    spawnDue();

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
    skipDeath,
    step,
  };
}
