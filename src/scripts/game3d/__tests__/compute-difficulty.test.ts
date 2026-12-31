import { describe, expect, test } from "bun:test";
import computeDifficulty from "../compute-difficulty";
import SIMULATION_CONFIG from "../simulation-config";

describe("computeDifficulty", () => {
  test("returns exact baseline values at score 0 and clamps negative or NaN scores to baseline", () => {
    const expected = {
      forwardSpeed: SIMULATION_CONFIG.forwardSpeed,
      beamGapHeight: SIMULATION_CONFIG.beamGapHeight,
      beamSpawnIntervalMs: SIMULATION_CONFIG.beamSpawnIntervalMs,
      debrisSpawnIntervalMs: SIMULATION_CONFIG.debrisSpawnIntervalMs,
    };

    expect(computeDifficulty(0, SIMULATION_CONFIG)).toEqual(expected);
    expect(computeDifficulty(-10, SIMULATION_CONFIG)).toEqual(expected);
    expect(computeDifficulty(-Infinity, SIMULATION_CONFIG)).toEqual(expected);
    expect(computeDifficulty(Number.NaN, SIMULATION_CONFIG)).toEqual(expected);
  });

  test("scales monotonically from baseline to ceiling and clamps strictly at high Scores", () => {
    const scores = [0, 10, 50, 100, 200, 300, 400, 500, 1000, 100000];
    const samples = scores.map((score) => computeDifficulty(score, SIMULATION_CONFIG));

    for (let i = 1; i < samples.length; i++) {
      expect(samples[i].forwardSpeed).toBeGreaterThanOrEqual(samples[i - 1].forwardSpeed);
      expect(samples[i].beamGapHeight).toBeLessThanOrEqual(samples[i - 1].beamGapHeight);
      expect(samples[i].beamSpawnIntervalMs).toBeLessThanOrEqual(
        samples[i - 1].beamSpawnIntervalMs,
      );
      expect(samples[i].debrisSpawnIntervalMs).toBeLessThanOrEqual(
        samples[i - 1].debrisSpawnIntervalMs,
      );
    }

    const base = samples[0];
    const mid = computeDifficulty(200, SIMULATION_CONFIG);
    const ceiling = computeDifficulty(400, SIMULATION_CONFIG);

    expect(mid.forwardSpeed).toBeGreaterThan(base.forwardSpeed);
    expect(mid.forwardSpeed).toBeLessThan(ceiling.forwardSpeed);
    expect(mid.beamGapHeight).toBeLessThan(base.beamGapHeight);
    expect(mid.beamGapHeight).toBeGreaterThan(ceiling.beamGapHeight);
    expect(mid.beamSpawnIntervalMs).toBeLessThan(base.beamSpawnIntervalMs);
    expect(mid.beamSpawnIntervalMs).toBeGreaterThan(ceiling.beamSpawnIntervalMs);
    expect(mid.debrisSpawnIntervalMs).toBeLessThan(base.debrisSpawnIntervalMs);
    expect(mid.debrisSpawnIntervalMs).toBeGreaterThan(ceiling.debrisSpawnIntervalMs);

    const expectedCeiling = {
      forwardSpeed: 24,
      beamGapHeight: 2.5,
      beamSpawnIntervalMs: 1400,
      debrisSpawnIntervalMs: 900,
    };
    expect(ceiling).toEqual(expectedCeiling);
    expect(computeDifficulty(500, SIMULATION_CONFIG)).toEqual(expectedCeiling);
    expect(computeDifficulty(1000, SIMULATION_CONFIG)).toEqual(expectedCeiling);
    expect(computeDifficulty(100000, SIMULATION_CONFIG)).toEqual(expectedCeiling);
    expect(computeDifficulty(Infinity, SIMULATION_CONFIG)).toEqual(expectedCeiling);
  });

  test("preserves passability, Fire cooldown, and Debris clearance invariants at ceiling", () => {
    const ceiling = computeDifficulty(100000, SIMULATION_CONFIG);
    const shipSize = SIMULATION_CONFIG.shipRadius * 2;
    const debrisSize = SIMULATION_CONFIG.debrisRadius * 2;

    // Gap comfortably exceeds Ship height (>= 2.2x) with room for Boost travel across Beam depth.
    expect(ceiling.beamGapHeight).toBeGreaterThanOrEqual(shipSize * 2.2);
    const crossTimeS = (SIMULATION_CONFIG.beamDepth + shipSize) / ceiling.forwardSpeed;
    const apexDrop = 0.5 * Math.abs(SIMULATION_CONFIG.gravity) * crossTimeS * crossTimeS;
    expect(ceiling.beamGapHeight - shipSize).toBeGreaterThan(apexDrop * 4);

    // Every Debris spawned at ceiling is shootable within Fire cooldown.
    expect(ceiling.debrisSpawnIntervalMs).toBeGreaterThanOrEqual(SIMULATION_CONFIG.fireCooldownMs);

    // Consecutive Beams at ceiling speed leave ample Z room for Ship and Debris clearance.
    const beamSpacingZ = (ceiling.forwardSpeed * ceiling.beamSpawnIntervalMs) / 1000;
    const minDebrisWindow =
      SIMULATION_CONFIG.beamDepth + debrisSize + SIMULATION_CONFIG.debrisBeamClearanceZ * 2;
    expect(beamSpacingZ).toBeGreaterThan(minDebrisWindow + shipSize);

    // Custom config safety: never tightens Gap below 2.2x Ship height or Debris below fireCooldownMs.
    const constrained = computeDifficulty(1000, {
      ...SIMULATION_CONFIG,
      shipRadius: 1.2,
      beamGapHeight: 3,
      fireCooldownMs: 1200,
      debrisSpawnIntervalMs: 1800,
    });
    expect(constrained.beamGapHeight).toBe(3);
    expect(constrained.debrisSpawnIntervalMs).toBe(1200);
  });
});
