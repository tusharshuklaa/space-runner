import { describe, expect, test } from "bun:test";
import createFrameClock from "../create-frame-clock";

describe("createFrameClock", () => {
  test("returns 0 on first tick, clamps large deltas, ignores backward clock steps, and returns 0 after reset", () => {
    const clock = createFrameClock(0.1);

    // First frame establishes baseline without producing a delta spike.
    expect(clock.tick(1000)).toBe(0);
    // Normal 16ms frame.
    expect(clock.tick(1016)).toBeCloseTo(0.016, 6);
    // Huge lag spike clamps to maxDtSeconds.
    expect(clock.tick(1516)).toBe(0.1);
    // Non-monotonic timestamp never produces negative dt.
    expect(clock.tick(1400)).toBe(0);

    // Simulate returning after a 60,000ms tab blur.
    clock.reset();
    expect(clock.tick(61400)).toBe(0);
    expect(clock.tick(61416)).toBeCloseTo(0.016, 6);
  });

  test("handles timestamp 0 accurately without treating it as uninitialized", () => {
    const clock = createFrameClock(0.1);

    expect(clock.tick(0)).toBe(0);
    expect(clock.tick(16)).toBeCloseTo(0.016, 6);
  });
});
