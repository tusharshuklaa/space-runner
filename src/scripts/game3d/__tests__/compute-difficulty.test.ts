import { describe, expect, test } from "bun:test";
import computeDifficulty from "../compute-difficulty";
import SIMULATION_CONFIG from "../simulation-config";

describe("computeDifficulty", () => {
  const { stages } = SIMULATION_CONFIG;

  test("starts at the first Stage, also for negative or NaN scores, and holds the last one", () => {
    for (const score of [0, -10, -Infinity, Number.NaN]) {
      expect(computeDifficulty(score)).toEqual(stages[0]);
    }
    for (const score of [400, 1000, Infinity]) {
      expect(computeDifficulty(score)).toEqual(stages[stages.length - 1]);
    }
  });

  test("meets every Stage exactly and blends halfway between two", () => {
    for (const stage of stages) expect(computeDifficulty(stage.fromScore)).toEqual(stage);
    expect(computeDifficulty(40)).toMatchObject({
      forwardSpeed: 12,
      beamSpawnIntervalMs: 3000,
      debrisSpawnIntervalMs: 2400,
    });
  });

  test("widens Gaps through existing Stage boundaries and holds the 2.75 floor", () => {
    expect(stages.map(({ beamGapHeight }) => beamGapHeight)).toEqual([
      4.29,
      4.29,
      4.01,
      3.73,
      3.45,
      2.75,
    ]);

    for (let score = 400; score <= 500; score++) {
      expect(computeDifficulty(score).beamGapHeight).toBe(2.75);
    }
  });

  test("only ever gets harder, with no Debris before 30", () => {
    for (let score = 1; score <= 450; score++) {
      const before = computeDifficulty(score - 1);
      const after = computeDifficulty(score);
      expect(after.forwardSpeed).toBeGreaterThanOrEqual(before.forwardSpeed);
      expect(after.beamGapHeight).toBeLessThanOrEqual(before.beamGapHeight);
      expect(after.beamSpawnIntervalMs).toBeLessThanOrEqual(before.beamSpawnIntervalMs);
      expect(after.debrisSpawnIntervalMs).toBeLessThanOrEqual(before.debrisSpawnIntervalMs);
    }
    expect(computeDifficulty(29).debrisSpawnIntervalMs).toBe(Infinity);
  });

  test("stays passable in every Stage, through a Gap and through a Breach", () => {
    const shipSize = SIMULATION_CONFIG.shipRadius * 2;
    for (const stage of stages) {
      const crossTimeS = (SIMULATION_CONFIG.beamDepth + shipSize) / stage.forwardSpeed;
      // Height lost either side of a Boost's peak while crossing.
      const drop = 0.5 * Math.abs(SIMULATION_CONFIG.gravity) * (crossTimeS / 2) ** 2;
      expect(stage.beamGapHeight - shipSize).toBeGreaterThan(drop * 4);
      expect(stage.beamGapHeight / 2 - shipSize).toBeGreaterThan(drop);

      const beamSpacingZ = (stage.forwardSpeed * stage.beamSpawnIntervalMs) / 1000;
      const debrisWindow =
        SIMULATION_CONFIG.beamDepth +
        SIMULATION_CONFIG.heavyRadius * 2 +
        SIMULATION_CONFIG.debrisBeamClearanceZ * 2;
      expect(beamSpacingZ).toBeGreaterThan(debrisWindow + shipSize);
      expect(stage.debrisSpawnIntervalMs).toBeGreaterThan(
        SIMULATION_CONFIG.fireCooldownMs * SIMULATION_CONFIG.heavyHits,
      );
    }
  });
});
