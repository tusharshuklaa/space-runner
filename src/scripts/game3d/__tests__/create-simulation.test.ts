import { describe, expect, test } from "bun:test";
import create, { type BeamClearEvent } from "../create-simulation";
import SIMULATION_CONFIG, { type SimulationConfig, type Stage } from "../simulation-config";

// One flat Stage and a floor at 0 unless a test says otherwise, so timings stay exact.
const createSimulation = (
  {
    forwardSpeed = 14,
    beamGapHeight = 3,
    beamSpawnIntervalMs = 2500,
    debrisSpawnIntervalMs = 1800,
    debrisKinds = ["rock"],
    ...config
  }: Partial<SimulationConfig & Omit<Stage, "fromScore">> = {},
  options?: Parameters<typeof create>[1],
) =>
  create(
    {
      eventHorizonY: 0,
      swirlHeight: 0,
      stages: [
        {
          fromScore: 0,
          forwardSpeed,
          beamGapHeight,
          beamSpawnIntervalMs,
          debrisSpawnIntervalMs,
          debrisKinds,
        },
      ],
      ...config,
    },
    options,
  );

describe("createSimulation", () => {
  test("countdown holds launch position and input for three unpaused seconds on every run", () => {
    const sim = createSimulation();
    sim.start(3);
    const launch = { ...sim.getState().ship };
    expect(launch.y - SIMULATION_CONFIG.eventHorizonY).toBeGreaterThan(7);
    for (const digit of [3, 2, 1]) {
      expect(sim.getState().phase).toBe("countdown");
      expect(Math.ceil(sim.getState().countdownMs / 1000)).toBe(digit);
      expect(sim.boost()).toBe(false);
      expect(sim.fire()).toBe(false);
      sim.setPaused(true);
      sim.step(5);
      sim.setPaused(false);
      sim.step(1);
      expect(sim.getState().ship).toEqual(launch);
      expect(sim.getState().elapsedMs).toBe(0);
    }
    expect(sim.getState().phase).toBe("playing");
    sim.step(0.1);
    expect(sim.getState().ship.y).toBeLessThan(launch.y);
    expect(sim.boost()).toBe(true);
    sim.start(3);
    expect(sim.getState().countdownMs).toBe(3000);
    expect(sim.getState().ship).toEqual(launch);
  });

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

describe("createSimulation beams", () => {
  test("spawns Beams on schedule at the horizon with ~25% Gap height bounded inside Corridor, reuses pool, and resets cleanly", () => {
    const seq = [0, 0.5, 0.9999];
    let idx = 0;
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        beamPoolSize: 4,
        beamGapHeight: 3,
        beamGapMargin: 1.2,
        beamInitialSpawnDistance: 56,
        beamSpawnDistance: 70,
        beamSpawnIntervalMs: 2500,
        beamDespawnOffsetZ: 16,
        debrisPoolSize: 0,
        shipStartY: 2.7,
        forwardSpeed: 14,
        gravity: 0,
      },
      { rng: () => seq[idx++ % seq.length] },
    );

    expect(sim.getState().beams.every((b) => !b.active)).toBe(true);

    sim.start();
    const activeAfterStart = sim.getState().beams.filter((b) => b.active);
    expect(activeAfterStart).toHaveLength(1);
    expect(activeAfterStart[0].z).toBe(56);
    expect(activeAfterStart[0].gapBottom).toBeCloseTo(1.2, 6);
    expect(activeAfterStart[0].gapTop).toBeCloseTo(4.2, 6);

    // Beams sit 14 * 2.5 = 35 apart: the second (z = 91) enters range at ship.z = 21, t = 1.5s.
    sim.step(1.499);
    expect(sim.getState().beams.filter((b) => b.active)).toHaveLength(1);

    sim.step(0.001);
    const active = sim.getState().beams.filter((b) => b.active);
    expect(active).toHaveLength(2);
    expect(active[1].z).toBeCloseTo(91, 5);
    expect(active[1].gapBottom).toBeCloseTo(4.5, 5);
    expect(active[1].gapTop).toBeCloseTo(7.5, 5);

    // Third Beam spawns near the upper bound, still cleanly inside Corridor.
    sim.step(2.5);
    const third = sim.getState().beams.find((b) => b.id === 3);
    expect(third).toBeDefined();
    expect(third!.gapTop - third!.gapBottom).toBeGreaterThanOrEqual(2.5);
    expect(third!.gapTop - third!.gapBottom).toBeLessThanOrEqual(3);
    expect(third!.gapBottom).toBeGreaterThanOrEqual(1.2);
    expect(third!.gapTop).toBeLessThanOrEqual(10.8);

    // Pool identity stays bounded and reset recycles every Beam.
    const poolRef = sim.getState().beams[0];
    sim.reset();
    expect(sim.getState().beams).toHaveLength(4);
    expect(sim.getState().beams[0]).toBe(poolRef);
    expect(sim.getState().beams.every((b) => !b.active)).toBe(true);
  });

  test("awards +10 once per cleared Beam passing clearOffsetZ, emits onBeamClear, and recycles passed Beams", () => {
    const clears: BeamClearEvent[] = [];
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        shipStartY: 6,
        gravity: 0,
        forwardSpeed: 10,
        beamPoolSize: 2,
        beamGapHeight: 4,
        beamGapMargin: 1,
        beamInitialSpawnDistance: 20,
        beamSpawnDistance: 20,
        beamSpawnIntervalMs: 2500,
        beamClearOffsetZ: 1.5,
        beamDespawnOffsetZ: 2,
        beamClearScore: 10,
        debrisPoolSize: 0,
      },
      {
        // Gap centered around y = 6 (minBottom = 1, maxBottom = 7, roll = 0.5 -> gapBottom = 4, gapTop = 8).
        rng: () => 0.5,
        onBeamClear: (e) => clears.push(e),
      },
    );

    sim.start();
    const firstBeam = sim.getState().beams[0];
    expect(firstBeam.z).toBe(20);

    // At t = 2.14s, ship.z = 21.4 < 20 + 1.5 (not cleared yet).
    sim.step(2.14);
    expect(sim.getState().score).toBe(0);
    expect(clears).toHaveLength(0);

    // At t = 2.16s, ship.z = 21.6 > 21.5 -> Beam 1 clears (+10).
    sim.step(0.02);
    expect(sim.getState().score).toBe(10);
    expect(clears).toHaveLength(1);
    expect(clears[0].beamId).toBe(1);
    expect(clears[0].z).toBe(20);
    expect(clears[0].score).toBe(10);
    expect(sim.getState().lastBeamClear).toEqual(clears[0]);

    // Advance to t = 7.36s: Beam 2 (spawned at t=2.5s, z=45) and Beam 3 (t=5.0s, z=70) clear too, reusing the 2-slot pool.
    for (let i = 0; i < 52; i++) {
      sim.step(0.1);
    }
    expect(sim.getState().score).toBe(30);
    expect(clears).toHaveLength(3);
    expect(sim.getState().beams).toHaveLength(2);
    expect(sim.getState().beams[0]).toBe(firstBeam);
  });

  test("crashes on upper or lower Beam segment without awarding +10, freezes Ship & Beams, and runs 600ms crash death timeline", () => {
    const clears: number[] = [];
    const baseOverrides = {
      corridorHeight: 12,
      eventHorizonY: 0,
      ceilingY: 12,
      gravity: 0,
      forwardSpeed: 10,
      shipRadius: 0.5,
      beamWidth: 10,
      beamDepth: 1.2,
      beamGapHeight: 3,
      beamGapMargin: 1.2,
      beamInitialSpawnDistance: 10,
      beamSpawnDistance: 70,
      beamSpawnIntervalMs: 5000,
      beamClearOffsetZ: 1.5,
      crashDeathMs: 600,
      skipDeathFromMs: 190,
      debrisPoolSize: 0,
    };

    // Gap at roll=0.5: minBottom=1.2, maxBottom=7.8 -> gapBottom=4.5, gapTop=7.5.
    // Upper hit: Ship center at 7.2 -> top = 7.7 > 7.5 (crash).
    const upper = createSimulation(
      { ...baseOverrides, shipStartY: 7.2 },
      { rng: () => 0.5, onBeamClear: (e) => clears.push(e.beamId) },
    );
    upper.start();
    // Single coarse step past Beam (z = 10 ± 0.6) -> must NOT tunnel and must NOT award +10!
    upper.step(1.3);
    expect(upper.getState().phase).toBe("dying");
    expect(upper.getState().deathCause).toBe("crash");
    expect(upper.getState().score).toBe(0);
    expect(clears).toHaveLength(0);
    expect(upper.getState().boostActive).toBe(false);
    expect(upper.boost()).toBe(false);
    const frozenBeamZ = upper.getState().beams[0].z;
    // Contact starts when shipZ + 0.5 == 10 - 0.6 = 9.4 -> tHit = 0.89s -> deathElapsedMs = 410ms.
    expect(upper.getState().ship.z).toBeCloseTo(8.9, 5);
    expect(upper.getState().deathElapsedMs).toBeCloseTo(410, 4);

    // Lower hit: Ship center at 4.8 -> bottom = 4.3 < 4.5 (crash at exact contact t = 0.89s).
    const lower = createSimulation({ ...baseOverrides, shipStartY: 4.8 }, { rng: () => 0.5 });
    lower.start();
    lower.step(0.88);
    expect(lower.getState().phase).toBe("playing");
    lower.step(0.02); // enters death at 0.89s, deathElapsedMs = 10ms
    expect(lower.getState().phase).toBe("dying");
    expect(lower.getState().deathCause).toBe("crash");
    expect(lower.getState().score).toBe(0);
    expect(lower.getState().beams[0].z).toBe(frozenBeamZ);

    // Verify exact 0->70->190->480->600ms crash death timing & Esc skip at 190ms.
    lower.step(0.06); // ~70ms
    expect(lower.getState().phase).toBe("dying");
    expect(lower.skipDeath()).toBe(false);
    lower.step(0.119); // ~189ms
    expect(lower.skipDeath()).toBe(false);
    lower.step(0.001); // ~190ms
    expect(lower.getState().phase).toBe("dying");
    lower.step(0.29); // ~480ms
    expect(lower.getState().phase).toBe("dying");
    lower.step(0.119); // ~599ms
    expect(lower.getState().phase).toBe("dying");
    lower.step(0.001); // ~600ms
    expect(lower.getState().phase).toBe("gameover");

    // Reduced motion ends crash death at 190ms.
    const reduced = createSimulation(
      { ...baseOverrides, shipStartY: 4.8, reducedDeathMs: 190 },
      { rng: () => 0.5, reducedMotion: true },
    );
    reduced.start();
    reduced.step(0.9);
    expect(reduced.getState().phase).toBe("dying");
    reduced.step(0.179);
    expect(reduced.getState().phase).toBe("dying");
    reduced.step(0.001);
    expect(reduced.getState().phase).toBe("gameover");

    // Esc skip succeeds at 190ms without starting a new Run.
    const skipped = createSimulation({ ...baseOverrides, shipStartY: 4.8 }, { rng: () => 0.5 });
    skipped.start();
    skipped.step(0.89);
    skipped.step(0.01); // 10ms into death
    expect(skipped.skipDeath()).toBe(false);
    skipped.step(0.18); // 190ms into death
    expect(skipped.skipDeath()).toBe(true);
    expect(skipped.getState().phase).toBe("gameover");
  });
});

describe("createSimulation debris and fire", () => {
  test("spawns Debris at horizon inside Corridor avoiding active Beams and reuses pool", () => {
    const seq = [0, 0.5, 0.9999];
    let idx = 0;
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        shipStartY: 11,
        gravity: 0,
        forwardSpeed: 10,
        beamPoolSize: 2,
        beamDepth: 2,
        beamInitialSpawnDistance: 44,
        beamSpawnDistance: 70,
        beamSpawnIntervalMs: 10000,
        debrisPoolSize: 2,
        debrisRadius: 0.7,
        debrisVerticalMargin: 1.4,
        debrisBeamClearanceZ: 5,
        debrisInitialSpawnDistance: 44,
        debrisSpawnDistance: 60,
        debrisSpawnIntervalMs: 1800,
        debrisDespawnOffsetZ: 4,
      },
      { rng: () => seq[idx++ % seq.length] },
    );

    expect(sim.getState().debris).toHaveLength(2);
    expect(sim.getState().debris.every((d) => !d.active)).toBe(true);

    sim.start();
    const active = sim.getState().debris.filter((d) => d.active);
    expect(active).toHaveLength(1);
    const beam = sim.getState().beams[0];
    // Initial Debris target z=44 collides with Beam at z=44 -> must shift clear of Beam margin.
    const minClearance = beam.depth / 2 + active[0].radius + 5;
    expect(Math.abs(active[0].z - beam.z)).toBeGreaterThanOrEqual(minClearance - 1e-6);
    expect(active[0].y).toBeGreaterThanOrEqual(1.4);
    expect(active[0].y).toBeLessThanOrEqual(10.6);

    // The next one is 10 * 1.8 = 18 further on, in range once ship.z passes 8.7.
    sim.step(0.9);
    expect(sim.getState().debris.filter((d) => d.active)).toHaveLength(2);

    // Pool identity stays fixed across reset.
    const poolSlot = sim.getState().debris[0];
    sim.reset();
    expect(sim.getState().debris).toHaveLength(2);
    expect(sim.getState().debris[0]).toBe(poolSlot);
    expect(sim.getState().debris.every((d) => !d.active)).toBe(true);
  });

  test("rate-limits Fire, blocks when idle/paused, pools projectiles, drops them out of range, and resets cooldown", () => {
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        shipStartY: 6,
        shipRadius: 0.5,
        gravity: 0,
        forwardSpeed: 10,
        beamPoolSize: 0,
        debrisPoolSize: 0,
        projectilePoolSize: 2,
        projectileSpeed: 50,
        projectileRadius: 0.35,
        projectileMaxDistanceZ: 40,
        fireCooldownMs: 360,
      },
      { rng: () => 0 },
    );

    // Blocked while idle.
    expect(sim.fire()).toBe(false);
    expect(sim.getState().projectiles).toHaveLength(2);
    expect(sim.getState().projectiles.every((p) => !p.active)).toBe(true);

    sim.start();
    // Blocked while paused.
    expect(sim.setPaused(true)).toBe(true);
    expect(sim.fire()).toBe(false);
    expect(sim.setPaused(false)).toBe(true);

    // First shot launches immediately.
    expect(sim.fire()).toBe(true);
    expect(sim.getState().projectiles.filter((p) => p.active)).toHaveLength(1);
    const firstProj = sim.getState().projectiles[0];
    expect(firstProj.z).toBeCloseTo(0.5, 6);
    expect(firstProj.y).toBe(6);

    // Rate-limited until 360ms elapse.
    expect(sim.fire()).toBe(false);
    sim.step(0.359);
    expect(sim.fire()).toBe(false);
    sim.step(0.001);
    expect(sim.fire()).toBe(true);
    expect(sim.getState().projectiles.filter((p) => p.active)).toHaveLength(2);

    // Pool exhaustion returns false without crashing.
    sim.step(0.36);
    expect(sim.fire()).toBe(false);

    // The first projectile leaves range and frees its slot.
    sim.step(0.36);
    expect(firstProj.active).toBe(false);
    expect(sim.fire()).toBe(true);

    // Reset clears projectiles and cooldown immediately.
    sim.reset();
    expect(sim.getState().projectiles.every((p) => !p.active)).toBe(true);
    expect(sim.getState().projectiles[0]).toBe(firstProj);
    sim.start();
    expect(sim.fire()).toBe(true);
  });

  test("destroys Debris on swept projectile hit without tunneling, awards +5, emits onDebrisDestroyed, recycles both pools, and never freezes Run", () => {
    const destroyed: { id: number; x: number; y: number; z: number; score: number }[] = [];
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        shipStartY: 6,
        shipRadius: 0.5,
        gravity: 0,
        forwardSpeed: 10,
        beamPoolSize: 0,
        debrisPoolSize: 2,
        debrisRadius: 0.7,
        debrisVerticalMargin: 1,
        debrisInitialSpawnDistance: 20,
        debrisSpawnIntervalMs: 10000,
        debrisDestroyScore: 5,
        projectilePoolSize: 2,
        projectileSpeed: 80,
        projectileRadius: 0.35,
        fireCooldownMs: 360,
      },
      {
        // minY=1, maxY=11, roll=0.5 -> Debris spawns at y=6 right in front of Ship at y=6.
        rng: () => 0.5,
        onDebrisDestroyed: (e) => destroyed.push(e),
      },
    );

    sim.start();
    const target = sim.getState().debris[0];
    expect(target.active).toBe(true);
    expect(target.y).toBeCloseTo(6, 6);
    expect(target.z).toBe(20);

    expect(sim.fire()).toBe(true);
    // Single coarse step of 0.5s: projectile moves from z=0.5 to z=40.5 (right past Debris at z=20!).
    sim.step(0.5);

    expect(sim.getState().phase).toBe("playing");
    expect(sim.getState().score).toBe(5);
    expect(sim.getState().debris.every((d) => !d.active)).toBe(true);
    expect(sim.getState().projectiles.every((p) => !p.active)).toBe(true);
    expect(destroyed).toHaveLength(1);
    expect(destroyed[0]).toMatchObject({ id: 1, x: 0, y: 6, z: 20, score: 5 });
    expect(sim.getState().lastDebrisDestroyed).toMatchObject({
      id: 1,
      x: 0,
      y: 6,
      z: 20,
      score: 5,
    });
    expect(sim.getState().ship.z).toBeCloseTo(5, 6);
  });

  test("crashes Ship on undestroyed Debris with deathCause='crash', unless a projectile destroys it first", () => {
    const base = {
      corridorHeight: 12,
      eventHorizonY: 0,
      ceilingY: 12,
      shipStartY: 6,
      shipRadius: 0.5,
      gravity: 0,
      forwardSpeed: 10,
      beamPoolSize: 0,
      debrisPoolSize: 2,
      debrisRadius: 0.7,
      debrisVerticalMargin: 1,
      debrisInitialSpawnDistance: 10,
      debrisSpawnIntervalMs: 10000,
      projectilePoolSize: 2,
      projectileSpeed: 50,
      projectileRadius: 0.35,
    };

    const crashSim = createSimulation(base, { rng: () => 0.5 });
    crashSim.start();
    // Contact starts when shipZ + 0.5 == 10 - 0.7 -> shipZ == 8.8 -> tHit = 0.88s.
    crashSim.step(0.87);
    expect(crashSim.getState().phase).toBe("playing");
    crashSim.step(0.01);
    expect(crashSim.getState().phase).toBe("dying");
    expect(crashSim.getState().deathCause).toBe("crash");
    expect(crashSim.getState().deathElapsedMs).toBeCloseTo(0, 5);
    expect(crashSim.getState().ship.z).toBeCloseTo(8.8, 5);
    expect(crashSim.fire()).toBe(false);

    // Last-step save: projectile reaches Debris at t=0.17s before Ship reaches it at t=0.88s.
    const savedSim = createSimulation(base, { rng: () => 0.5 });
    savedSim.start();
    expect(savedSim.fire()).toBe(true);
    savedSim.step(1.2);
    expect(savedSim.getState().phase).toBe("playing");
    expect(savedSim.getState().score).toBe(5);
    expect(savedSim.getState().debris.every((d) => !d.active)).toBe(true);

    // Single coarse step straight through undestroyed Debris at z=20 (tHit=1.88s -> deathElapsedMs=120ms).
    const noHitSim = createSimulation(
      { ...base, debrisInitialSpawnDistance: 20, shipStartY: 6 },
      { rng: () => 0.5 },
    );
    noHitSim.start();
    noHitSim.step(2.0);
    expect(noHitSim.getState().phase).toBe("dying");
    expect(noHitSim.getState().deathCause).toBe("crash");
    expect(noHitSim.getState().ship.z).toBeCloseTo(18.8, 5);
    expect(noHitSim.getState().deathElapsedMs).toBeCloseTo(120, 4);
  });
});

describe("createSimulation Breaches", () => {
  // Gap is 4.5-7.5, so Blocks are 1.5 tall: 7.5-9 touches the Gap, 9-10.5 stands alone.
  const facing = (shipStartY: number, extra = {}) => {
    const sim = createSimulation(
      {
        shipStartY,
        shipRadius: 0.5,
        gravity: 0,
        forwardSpeed: 10,
        beamInitialSpawnDistance: 20,
        beamSpawnIntervalMs: 10000,
        debrisPoolSize: 0,
        projectileSpeed: 100,
        fireCooldownMs: 100,
        ...extra,
      },
      { rng: () => 0.5 },
    );
    sim.start();
    return sim;
  };
  const shoot = (sim: ReturnType<typeof facing>, times: number) => {
    for (let i = 0; i < times; i++) {
      expect(sim.fire()).toBe(true);
      sim.step(0.2);
    }
  };

  test("three hits on one Block open a Breach that pays +5", () => {
    const sim = facing(9.75);
    const beam = sim.getState().beams[0];
    shoot(sim, 2);
    expect(beam.breach).toBeNull();
    expect(beam.cracks).toMatchObject([{ index: 2, hits: 2 }]);

    // Cracks stay while the player does something else.
    sim.step(0.5);
    shoot(sim, 1);
    expect(beam.breach).toMatchObject({ index: 2, bottom: 9, top: 10.5 });
    expect(beam.cracks).toHaveLength(0);

    sim.step(1.2);
    expect(sim.getState().phase).toBe("playing");
    expect(sim.getState().score).toBe(5);
    expect(sim.getState().lastBeamClear?.points).toBe(5);
  });

  test("two hits are not enough: the Ship still crashes", () => {
    const sim = facing(9.75);
    shoot(sim, 2);
    sim.step(1.6);
    expect(sim.getState().deathCause).toBe("crash");
  });

  test("a Breach beside the Gap widens it, and the Ship's centre decides the points", () => {
    // At 7.4 the Ship overlaps both openings: only the merged one lets it through.
    const sim = facing(7.6);
    shoot(sim, 3);
    expect(sim.getState().beams[0].breach?.index).toBe(1);
    sim.getState().ship.y = 7.4;
    sim.step(1.7);
    expect(sim.getState().phase).toBe("playing");
    expect(sim.getState().score).toBe(10);
  });

  test("allows one Breach per Beam and lets shots through only where it is open", () => {
    const sim = facing(9.75);
    const beam = sim.getState().beams[0];
    shoot(sim, 3);
    sim.fire();
    sim.step(0.15);
    expect(sim.getState().projectiles.some((p) => p.active && p.z > beam.z)).toBe(true);

    sim.getState().ship.y = 3;
    shoot(sim, 3);
    expect(beam.breach?.index).toBe(2);
    expect(beam.cracks).toHaveLength(0);
  });

  test("never cracks a Block the Ship could not fit through", () => {
    // Gap is 3.9-6.9, so the third Block up is 9.9-11.4: past what a Ship under a 10.8 ceiling reaches.
    const sim = facing(10.5, { ceilingY: 10.8 });
    const beam = sim.getState().beams[0];
    shoot(sim, 3);
    expect(beam.breach).toBeNull();
    expect(beam.cracks).toHaveLength(0);
  });

  test("a Beam shields the Debris behind it", () => {
    const sim = facing(9.75, {
      debrisPoolSize: 1,
      debrisInitialSpawnDistance: 28,
      debrisSpawnIntervalMs: 10000,
      debrisVerticalMargin: 9.75,
    });
    expect(sim.getState().debris[0].y).toBeCloseTo(9.75, 6);
    sim.fire();
    sim.step(0.4);
    expect(sim.getState().debris[0].active).toBe(true);
    expect(sim.getState().score).toBe(0);
  });
});

describe("createSimulation Debris kinds", () => {
  const against = (kind: "heavy" | "drifter") => {
    const sim = createSimulation(
      {
        shipStartY: 6,
        gravity: 0,
        forwardSpeed: 10,
        beamPoolSize: 0,
        debrisPoolSize: 1,
        debrisInitialSpawnDistance: 25,
        debrisSpawnIntervalMs: 10000,
        debrisKinds: [kind],
        projectileSpeed: 100,
        fireCooldownMs: 100,
      },
      { rng: () => 0.5 },
    );
    sim.start();
    return sim;
  };

  test("a Heavy takes three hits and pays +10", () => {
    const sim = against("heavy");
    const heavy = sim.getState().debris[0];
    expect(heavy.radius).toBe(SIMULATION_CONFIG.heavyRadius);
    for (const hits of [1, 2]) {
      sim.fire();
      sim.step(0.25);
      expect(heavy).toMatchObject({ active: true, hitsTaken: hits });
      expect(sim.getState().score).toBe(0);
    }
    sim.fire();
    sim.step(0.25);
    expect(heavy.active).toBe(false);
    expect(sim.getState().score).toBe(10);
    expect(sim.getState().lastDebrisDestroyed).toMatchObject({ kind: "heavy", points: 10 });
  });

  test("a Drifter moves up and down within its reach", () => {
    const sim = against("drifter");
    const drifter = sim.getState().debris[0];
    const heights: number[] = [];
    for (let i = 0; i < 100; i++) {
      sim.step(0.02);
      heights.push(drifter.y - drifter.baseY);
    }
    expect(Math.max(...heights) - Math.min(...heights)).toBeGreaterThan(2);
    expect(Math.max(...heights.map(Math.abs))).toBeLessThanOrEqual(SIMULATION_CONFIG.drifterReach);
  });
});

describe("createSimulation Stages", () => {
  test("the real opening has Beams right away, no Debris before 30, and clears the Black Hole", () => {
    const sim = create({ gravity: 0 }, { rng: () => 0 });
    sim.start();
    const seen = new Map<number, { score: number; bottom: number }>();
    expect(sim.getState().forwardSpeed).toBe(7);
    expect(sim.getState().beams[0].z).toBe(35);
    while (sim.getState().score < 60) {
      sim.step(0.05);
      const { beams, debris, ship, score, phase } = sim.getState();
      expect(phase).toBe("playing");
      const next = beams
        .filter((b) => b.active && !b.cleared)
        .reduce((a, b) => (a.z < b.z ? a : b));
      ship.y = (next.gapBottom + next.gapTop) / 2;
      expect(next.gapBottom).toBeGreaterThanOrEqual(1.2 - 1e-9);
      for (const item of debris) {
        if (!item.active) continue;
        // Out of the way: this test is about when Debris arrives, not about dodging it.
        item.x = 50;
        if (item.z <= ship.z && !seen.has(item.id)) seen.set(item.id, { score, bottom: item.y });
      }
    }
    expect(seen.size).toBeGreaterThan(0);
    for (const { score, bottom } of seen.values()) {
      expect(score).toBeGreaterThanOrEqual(30);
      expect(bottom).toBeGreaterThanOrEqual(1.4 - 1e-9);
    }
  });

  test("Score speeds up the Ship at once, leaves active Beams alone, and start() goes back", () => {
    const stage = {
      forwardSpeed: 14,
      beamGapHeight: 3,
      beamSpawnIntervalMs: 2500,
      debrisSpawnIntervalMs: 10000,
      debrisKinds: ["rock"] as const,
    };
    const sim = createSimulation(
      {
        stages: [
          { fromScore: 0, ...stage },
          { fromScore: 20, ...stage, forwardSpeed: 24, beamGapHeight: 2 },
        ],
        shipStartY: 6,
        gravity: 0,
        beamInitialSpawnDistance: 12,
        debrisInitialSpawnDistance: 20,
      },
      { rng: () => 0.5 },
    );
    sim.start();
    const [first, second] = sim.getState().beams;
    // The second Beam is met 10 points later, so it is already halfway to the next Stage.
    expect(first.gapTop - first.gapBottom).toBeCloseTo(3, 6);
    expect(second.gapTop - second.gapBottom).toBeCloseTo(2.5, 6);

    sim.step(1);
    expect(sim.getState().score).toBe(10);
    expect(sim.getState().forwardSpeed).toBe(19);
    expect(second.gapTop - second.gapBottom).toBeCloseTo(2.5, 6);

    sim.start();
    expect(sim.getState().score).toBe(0);
    expect(sim.getState().forwardSpeed).toBe(14);
    expect(sim.getState().beams[0].gapTop - sim.getState().beams[0].gapBottom).toBeCloseTo(3, 6);
  });
});

describe("createSimulation review regressions", () => {
  test("fires onDebrisDestroyed for every Debris destroyed in one step", () => {
    const destroyed: { id: number; score: number }[] = [];
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        shipStartY: 6,
        shipRadius: 0.5,
        gravity: 0,
        forwardSpeed: 10,
        beamPoolSize: 0,
        debrisPoolSize: 4,
        debrisRadius: 0.7,
        debrisVerticalMargin: 1,
        debrisInitialSpawnDistance: 40,
        debrisSpawnDistance: 50,
        debrisSpawnIntervalMs: 1200,
        projectilePoolSize: 4,
        projectileSpeed: 100,
        projectileRadius: 0.35,
        fireCooldownMs: 200,
      },
      {
        rng: () => 0.5,
        onDebrisDestroyed: (e) => destroyed.push({ id: e.id, score: e.score }),
      },
    );
    sim.start();
    sim.fire(); // proj 1 at z=0.5, debris 1 at z=40
    sim.step(0.2); // proj 1 at z=20.5, debris 2 spawns at z=52
    expect(sim.getState().debris.filter((d) => d.active)).toHaveLength(2);
    expect(sim.fire()).toBe(true); // proj 2 at z=2.5
    // In 0.5s: proj 1 travels 20.5 -> 70.5 (hits debris 1 at z=40), proj 2 travels 2.5 -> 52.5 (hits debris 2 at z=52).
    sim.step(0.5);
    expect(destroyed).toHaveLength(2);
    expect(destroyed.map((d) => d.score)).toEqual([5, 10]);
  });

  test("catches fast vertical arc crossing completely through a Debris in one step (no tunneling)", () => {
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: -10,
        ceilingY: 12,
        shipStartY: 0,
        shipRadius: 0.2,
        gravity: -100,
        boostVelocity: 40,
        forwardSpeed: 1,
        beamPoolSize: 0,
        debrisPoolSize: 2,
        debrisRadius: 0.3,
        debrisVerticalMargin: 0,
        debrisInitialSpawnDistance: 0.4,
        debrisSpawnIntervalMs: 10000,
        crashDeathMs: 1200,
      },
      // y range is [-10, 12], roll = (4 - (-10)) / 22 -> debris at y = 4.
      { rng: () => 14 / 22 },
    );

    sim.start();
    sim.boost();
    // Debris z-overlap interval is [t0=0, t1=0.9]: y(0)=0, yPeak(0.4)=8, y(0.9)=-4.5 (all outside [3.5, 4.5]).
    // Old [t0, tPeak, t1] sampling missed debris entirely; exact quadratic hits at t=0.1 (ship.z=0.1).
    sim.step(1.0);
    expect(sim.getState().phase).toBe("dying");
    expect(sim.getState().deathCause).toBe("crash");
    expect(sim.getState().ship.z).toBeCloseTo(0.1, 4);
  });

  test("single projectile cannot destroy or ghost-save two Debris in one step", () => {
    const destroyed: number[] = [];
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        shipStartY: 6,
        shipRadius: 0.5,
        gravity: 0,
        forwardSpeed: 10,
        beamPoolSize: 0,
        debrisPoolSize: 4,
        debrisRadius: 0.7,
        debrisVerticalMargin: 1,
        debrisInitialSpawnDistance: 10,
        debrisSpawnDistance: 12,
        debrisSpawnIntervalMs: 400,
        projectilePoolSize: 1,
        projectileSpeed: 50,
        projectileRadius: 0.35,
        fireCooldownMs: 1000,
      },
      {
        rng: () => 0.5,
        onDebrisDestroyed: (e) => destroyed.push(e.id),
      },
    );

    sim.start();
    sim.step(0.2); // debris 1 at z=10, debris 2 spawns at z=14, ship at z=2.
    expect(sim.getState().debris.filter((d) => d.active)).toHaveLength(2);
    expect(sim.fire()).toBe(true); // single projectile at z=2.5.

    // Single coarse step: projectile destroys debris 1 (t~0.13s), then gets consumed;
    // Ship must crash into undestroyed debris 2 (contact at z=12.8 -> t=1.08s, 120ms into death).
    sim.step(1.2);
    expect(destroyed).toEqual([1]);
    expect(sim.getState().phase).toBe("dying");
    expect(sim.getState().deathCause).toBe("crash");
    expect(sim.getState().ship.z).toBeCloseTo(12.8, 5);
  });

  test("crash branch uses pre-hit stepSpeed instead of retroactively bumped speed", () => {
    const stage = {
      forwardSpeed: 14,
      beamGapHeight: 2,
      beamSpawnIntervalMs: 10000,
      debrisSpawnIntervalMs: 10000,
      debrisKinds: ["rock"] as const,
    };
    const exactSim = createSimulation(
      {
        stages: [
          { fromScore: 0, ...stage },
          { fromScore: 10, ...stage, forwardSpeed: 24 },
        ],
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        shipStartY: 6,
        shipRadius: 0.5,
        gravity: 0,
        beamPoolSize: 2,
        beamDepth: 1.2,
        beamGapMargin: 1,
        beamInitialSpawnDistance: 20,
        debrisPoolSize: 2,
        debrisRadius: 0.7,
        debrisVerticalMargin: 5.5, // minY=5.5, maxY=6.5 -> roll=0 => y=5.5 (within reach of y=6).
        debrisInitialSpawnDistance: 10,
        projectilePoolSize: 1,
        projectileSpeed: 80,
        projectileRadius: 0.35,
      },
      // roll=0 -> Beam gap [1, 3] (solid at y=6), Debris y=5.5 (within Ship/projectile reach).
      { rng: () => 0 },
    );
    exactSim.start();
    expect(exactSim.fire()).toBe(true);
    // Beam front hit: z = 20 - 0.6 - 0.5 = 18.9 -> tHit = 18.9 / 14 = 1.35s (150ms into death).
    // Projectile destroys Debris at z=10 before tHit, bumping forwardSpeed > 14.
    // Crash z must stay stepSpeed * tHit = 18.9 (not bumped speed * tHit).
    exactSim.step(1.5);
    expect(exactSim.getState().score).toBe(5);
    expect(exactSim.getState().forwardSpeed).toBeGreaterThan(14);
    expect(exactSim.getState().phase).toBe("dying");
    expect(exactSim.getState().ship.z).toBeCloseTo(18.9, 5);
  });

  test("resolveSafeDebrisZ handles exact targetZ === beam.z float boundary without dropping spawn", () => {
    const sim = createSimulation(
      {
        corridorHeight: 12,
        eventHorizonY: 0,
        ceilingY: 12,
        shipStartY: 6,
        gravity: 0,
        forwardSpeed: 14,
        beamPoolSize: 4,
        beamDepth: 1.2,
        beamInitialSpawnDistance: 44,
        beamSpawnIntervalMs: 10000,
        debrisPoolSize: 4,
        debrisRadius: 0.75,
        debrisBeamClearanceZ: 5,
        debrisInitialSpawnDistance: 44,
        debrisSpawnIntervalMs: 10000,
      },
      { rng: () => 0.5 },
    );

    sim.start();
    const beam = sim.getState().beams[0];
    const activeDebris = sim.getState().debris.filter((d) => d.active);
    expect(activeDebris).toHaveLength(1);
    const minSeparation = 1.2 / 2 + 0.75 + 5;
    expect(activeDebris[0].z).toBeCloseTo(beam.z + minSeparation, 6);
  });

  test("awards +10 the moment the Ship leaves the Beam and supports skipDeath(true)", () => {
    const { beamClearOffsetZ, beamDepth, shipRadius } = SIMULATION_CONFIG;
    expect(beamClearOffsetZ).toBeCloseTo(beamDepth / 2 + shipRadius, 9);
    const sim = createSimulation(
      {
        shipStartY: 6,
        gravity: 0,
        forwardSpeed: 10,
        beamInitialSpawnDistance: 10,
        beamSpawnIntervalMs: 10000,
        debrisPoolSize: 0,
      },
      { rng: () => 0.5 },
    );
    sim.start();
    // At t = 1.11s, ship.z = 11.1 < 10 + 1.15 (not cleared yet).
    sim.step(1.11);
    expect(sim.getState().score).toBe(0);
    sim.step(0.01);
    expect(sim.getState().score).toBe(10);

    // skipDeath(true) finishes death immediately even before skipDeathFromMs (190ms).
    const deathSim = createSimulation({
      shipStartY: 4,
      eventHorizonY: 0,
      gravity: -8,
      eventHorizonDeathMs: 280,
      skipDeathFromMs: 190,
      beamPoolSize: 0,
      debrisPoolSize: 0,
    });
    deathSim.start();
    deathSim.step(1.0);
    expect(deathSim.getState().phase).toBe("dying");
    expect(deathSim.skipDeath()).toBe(false);
    expect(deathSim.skipDeath(true)).toBe(true);
    expect(deathSim.getState().phase).toBe("gameover");
  });
});
