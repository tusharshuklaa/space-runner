import SIMULATION_CONFIG, { type SimulationConfig } from "./simulation-config";

type RunPhase = "idle" | "playing" | "dying" | "gameover";
export type DeathCause = "eventHorizon" | "crash";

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
  skipDeath: () => boolean;
  step: (dtSeconds: number) => void;
}

const freshState = (config: SimulationConfig, reducedMotion: boolean): SimulationState => ({
  phase: "idle",
  paused: false,
  ship: { x: 0, y: config.shipStartY, z: 0, vy: 0 },
  score: 0,
  forwardSpeed: config.forwardSpeed,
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
  options: { reducedMotion?: boolean } = {},
): Simulation {
  const config: SimulationConfig = { ...SIMULATION_CONFIG, ...overrides };
  let reducedMotion = options.reducedMotion ?? false;
  let state = freshState(config, reducedMotion);

  const reset = () => {
    state = freshState(config, reducedMotion);
  };

  const start = () => {
    state = freshState(config, reducedMotion);
    state.phase = "playing";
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

  const enterEventHorizonDeath = (dtSeconds: number) => {
    const { ship } = state;
    const distance = ship.y - config.eventHorizonY;
    // Solve y + vy * t + 0.5 * g * t^2 = eventHorizonY for t >= 0 (g < 0).
    const discriminant = ship.vy * ship.vy - 2 * config.gravity * distance;
    const tHit =
      config.gravity < 0 && discriminant >= 0 && distance > 0
        ? Math.min(dtSeconds, Math.max(0, (-ship.vy - Math.sqrt(discriminant)) / config.gravity))
        : 0;
    const remainingMs = Math.max(0, (dtSeconds - tHit) * 1000);

    ship.z += state.forwardSpeed * tHit;
    ship.y = config.eventHorizonY;
    ship.vy = 0;
    state.elapsedMs += tHit * 1000;
    state.boostActive = false;
    state.phase = "dying";
    state.deathCause = "eventHorizon";
    state.deathStartY = config.eventHorizonY;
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

    const { ship } = state;
    const nextY = ship.y + ship.vy * dtSeconds + 0.5 * config.gravity * dtSeconds * dtSeconds;
    if (nextY <= config.eventHorizonY + 1e-9) {
      enterEventHorizonDeath(dtSeconds);
      return;
    }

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
    skipDeath,
    step,
  };
}
