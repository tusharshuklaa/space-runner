import { describe, expect, test } from "bun:test";
import createSimulation from "../create-simulation";
import SIMULATION_CONFIG from "../simulation-config";

describe("createSimulation", () => {
  test("starts idle at configured spawn position with zero score, then starts and resets cleanly", () => {
    const sim = createSimulation();
    const initial = sim.getState();

    expect(initial.phase).toBe("idle");
    expect(initial.ship.x).toBe(0);
    expect(initial.ship.y).toBe(SIMULATION_CONFIG.shipStartY);
    expect(initial.ship.z).toBe(0);
    expect(initial.ship.vy).toBe(0);
    expect(initial.score).toBe(0);
    expect(initial.deathCause).toBeNull();

    sim.start();
    const started = sim.getState();
    expect(started.phase).toBe("playing");
    expect(started.ship.y).toBe(SIMULATION_CONFIG.shipStartY);
    expect(started.ship.z).toBe(0);
    expect(started.score).toBe(0);

    sim.step(0.2);
    sim.reset();
    const reset = sim.getState();
    expect(reset.phase).toBe("idle");
    expect(reset.ship.y).toBe(SIMULATION_CONFIG.shipStartY);
    expect(reset.ship.z).toBe(0);
    expect(reset.ship.vy).toBe(0);
    expect(reset.score).toBe(0);
  });

  test("stays stationary while idle", () => {
    const sim = createSimulation();
    sim.step(0.5);

    const state = sim.getState();
    expect(state.phase).toBe("idle");
    expect(state.ship.z).toBe(0);
    expect(state.ship.y).toBe(SIMULATION_CONFIG.shipStartY);
    expect(state.ship.vy).toBe(0);
  });

  test("advances +Z at constant speed and pulls Ship down with Black Hole gravity, identically across step sizes", () => {
    const coarse = createSimulation({
      shipStartY: 8,
      forwardSpeed: 10,
      gravity: -20,
      eventHorizonY: 0,
    });
    const fine = createSimulation({
      shipStartY: 8,
      forwardSpeed: 10,
      gravity: -20,
      eventHorizonY: 0,
    });

    coarse.start();
    fine.start();

    coarse.step(0.5);
    for (let i = 0; i < 50; i++) {
      fine.step(0.01);
    }

    // y = 8 + 0.5 * (-20) * 0.5^2 = 5.5; vy = -20 * 0.5 = -10; z = 10 * 0.5 = 5
    expect(coarse.getState().ship.y).toBeCloseTo(5.5, 6);
    expect(coarse.getState().ship.vy).toBeCloseTo(-10, 6);
    expect(coarse.getState().ship.z).toBeCloseTo(5, 6);

    expect(fine.getState().ship.y).toBeCloseTo(coarse.getState().ship.y, 6);
    expect(fine.getState().ship.vy).toBeCloseTo(coarse.getState().ship.vy, 6);
    expect(fine.getState().ship.z).toBeCloseTo(coarse.getState().ship.z, 6);
  });

  test("applies one discrete Boost impulse per call, ignores Boost when idle, restarts boost timer, and clamps at ceiling", () => {
    const sim = createSimulation({
      shipStartY: 6,
      ceilingY: 10,
      gravity: -20,
      boostVelocity: 10,
      boostDurationMs: 180,
    });

    expect(sim.boost()).toBe(false);
    expect(sim.getState().ship.vy).toBe(0);

    sim.start();
    sim.step(0.1);
    expect(sim.getState().ship.vy).toBeCloseTo(-2, 6);

    expect(sim.boost()).toBe(true);
    expect(sim.getState().ship.vy).toBe(10);
    expect(sim.getState().boostActive).toBe(true);
    expect(sim.getState().boostElapsedMs).toBe(0);

    // Repeating Boost replaces vertical velocity instead of stacking to 20.
    sim.step(0.05);
    expect(sim.getState().boostElapsedMs).toBeCloseTo(50, 6);
    expect(sim.boost()).toBe(true);
    expect(sim.getState().ship.vy).toBe(10);
    expect(sim.getState().boostElapsedMs).toBe(0);

    // Boost expires after 180ms.
    sim.step(0.18);
    expect(sim.getState().boostActive).toBe(false);

    // Ceiling clamps Ship cleanly and stops upward velocity.
    sim.start();
    const highSim = createSimulation({
      shipStartY: 9.8,
      ceilingY: 10,
      gravity: -10,
      boostVelocity: 10,
    });
    highSim.start();
    highSim.boost();
    highSim.step(0.1);
    expect(highSim.getState().ship.y).toBe(10);
    expect(highSim.getState().ship.vy).toBe(0);
  });

  test("triggers Event Horizon death at eventHorizonY, freezes +Z, ignores Boost, and reaches gameover at 280ms", () => {
    const sim = createSimulation({
      shipStartY: 4,
      eventHorizonY: 0,
      gravity: -8,
      forwardSpeed: 10,
      eventHorizonDeathMs: 280,
    });
    sim.start();
    sim.boost();

    // Wait: override vy by starting clean without boost so crossing time is exact:
    // 4 + 0.5 * (-8) * t^2 = 0 -> t = 1.0s
    sim.start();
    sim.step(0.99);
    expect(sim.getState().phase).toBe("playing");

    // Step past horizon by 0.01s -> crosses exactly at 1.0s, deathElapsedMs = 0ms
    sim.step(0.01);
    const dying = sim.getState();
    expect(dying.phase).toBe("dying");
    expect(dying.deathCause).toBe("eventHorizon");
    expect(dying.ship.y).toBe(0);
    expect(dying.ship.vy).toBe(0);
    expect(dying.ship.z).toBeCloseTo(10, 6);
    expect(dying.boostActive).toBe(false);
    expect(sim.boost()).toBe(false);

    sim.step(0.279);
    expect(sim.getState().phase).toBe("dying");
    expect(sim.getState().ship.z).toBeCloseTo(10, 6);

    sim.step(0.001);
    expect(sim.getState().phase).toBe("gameover");
    expect(sim.boost()).toBe(false);
  });

  test("single coarse step crossing Event Horizon matches exact crossing time", () => {
    const sim = createSimulation({
      shipStartY: 4,
      eventHorizonY: 0,
      gravity: -8,
      forwardSpeed: 10,
      eventHorizonDeathMs: 280,
    });
    sim.start();
    sim.step(1.1);

    const state = sim.getState();
    expect(state.phase).toBe("dying");
    expect(state.deathCause).toBe("eventHorizon");
    expect(state.ship.y).toBe(0);
    expect(state.ship.z).toBeCloseTo(10, 6);
    expect(state.deathElapsedMs).toBeCloseTo(100, 5);
  });

  test("ends reduced-motion death at 190ms and respects setReducedMotion", () => {
    const sim = createSimulation(
      { shipStartY: 4, eventHorizonY: 0, gravity: -8, reducedDeathMs: 190 },
      { reducedMotion: false },
    );
    sim.setReducedMotion(true);
    sim.start();
    sim.step(1.0);
    expect(sim.getState().phase).toBe("dying");

    sim.step(0.189);
    expect(sim.getState().phase).toBe("dying");

    sim.step(0.001);
    expect(sim.getState().phase).toBe("gameover");
  });

  test("allows skipDeath only after 190ms while dying, and never starts a new Run", () => {
    const sim = createSimulation({
      shipStartY: 4,
      eventHorizonY: 0,
      gravity: -8,
      eventHorizonDeathMs: 280,
      skipDeathFromMs: 190,
    });

    expect(sim.skipDeath()).toBe(false);

    sim.start();
    expect(sim.skipDeath()).toBe(false);

    sim.step(1.0);
    expect(sim.getState().phase).toBe("dying");

    sim.step(0.189);
    expect(sim.skipDeath()).toBe(false);
    expect(sim.getState().phase).toBe("dying");

    sim.step(0.001);
    expect(sim.skipDeath()).toBe(true);
    expect(sim.getState().phase).toBe("gameover");
    expect(sim.skipDeath()).toBe(false);
  });

  test("pauses only while playing, freezes step and Boost/timers, and clears pause on resume/start/reset", () => {
    const sim = createSimulation({
      shipStartY: 6,
      gravity: -20,
      forwardSpeed: 10,
      boostVelocity: 10,
      boostDurationMs: 180,
    });

    // Cannot pause while idle.
    expect(sim.isPaused()).toBe(false);
    expect(sim.getState().paused).toBe(false);
    expect(sim.setPaused(true)).toBe(false);
    expect(sim.isPaused()).toBe(false);

    sim.start();
    sim.boost();
    sim.step(0.05);
    const snapshot = structuredClone(sim.getState());

    expect(sim.setPaused(true)).toBe(true);
    expect(sim.isPaused()).toBe(true);
    expect(sim.getState().paused).toBe(true);
    // Double-pause is a no-op returning false.
    expect(sim.setPaused(true)).toBe(false);

    // While paused: step and Boost do nothing, timers stay frozen.
    sim.step(1.0);
    expect(sim.boost()).toBe(false);
    expect(sim.getState().ship).toEqual(snapshot.ship);
    expect(sim.getState().elapsedMs).toBe(snapshot.elapsedMs);
    expect(sim.getState().boostActive).toBe(snapshot.boostActive);
    expect(sim.getState().boostElapsedMs).toBe(snapshot.boostElapsedMs);

    // Resume restores stepping and Boost cleanly.
    expect(sim.setPaused(false)).toBe(true);
    expect(sim.isPaused()).toBe(false);
    expect(sim.setPaused(false)).toBe(false);
    sim.step(0.05);
    expect(sim.getState().ship.z).toBeGreaterThan(snapshot.ship.z);
    expect(sim.getState().boostElapsedMs).toBeCloseTo(100, 6);

    // Reset and start clear paused state.
    expect(sim.setPaused(true)).toBe(true);
    sim.reset();
    expect(sim.isPaused()).toBe(false);
    expect(sim.getState().paused).toBe(false);

    sim.start();
    expect(sim.setPaused(true)).toBe(true);
    sim.start();
    expect(sim.isPaused()).toBe(false);
    expect(sim.getState().paused).toBe(false);
  });

  test("refuses to pause while dying or gameover", () => {
    const sim = createSimulation({
      shipStartY: 4,
      eventHorizonY: 0,
      gravity: -8,
      eventHorizonDeathMs: 280,
    });

    sim.start();
    sim.step(1.0);
    expect(sim.getState().phase).toBe("dying");
    expect(sim.setPaused(true)).toBe(false);
    expect(sim.isPaused()).toBe(false);

    sim.step(0.28);
    expect(sim.getState().phase).toBe("gameover");
    expect(sim.setPaused(true)).toBe(false);
    expect(sim.isPaused()).toBe(false);
  });
});
