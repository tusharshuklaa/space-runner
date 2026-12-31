import { describe, expect, test } from "bun:test";
import computeCameraShake from "../compute-camera-shake";

describe("computeCameraShake", () => {
  test("produces 2 vertical cycles in hard 30ms steps matching motion-contract.md, suppressed under reduced motion", () => {
    expect(computeCameraShake(-1, 120, 2, false)).toBe(0);
    expect(computeCameraShake(0, 120, 2, false)).toBe(-2);
    expect(computeCameraShake(29, 120, 2, false)).toBe(-2);
    expect(computeCameraShake(30, 120, 2, false)).toBe(2);
    expect(computeCameraShake(59, 120, 2, false)).toBe(2);
    expect(computeCameraShake(60, 120, 2, false)).toBe(-2);
    expect(computeCameraShake(89, 120, 2, false)).toBe(-2);
    expect(computeCameraShake(90, 120, 2, false)).toBe(2);
    expect(computeCameraShake(119, 120, 2, false)).toBe(2);
    expect(computeCameraShake(120, 120, 2, false)).toBe(0);

    // Works for Debris hit (1u shake).
    expect(computeCameraShake(15, 120, 1, false)).toBe(-1);
    expect(computeCameraShake(45, 120, 1, false)).toBe(1);

    // Suppressed under reduced motion.
    expect(computeCameraShake(15, 120, 2, true)).toBe(0);
    expect(computeCameraShake(45, 120, 2, true)).toBe(0);
  });
});
