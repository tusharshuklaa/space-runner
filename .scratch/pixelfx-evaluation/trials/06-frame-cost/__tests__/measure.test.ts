import { describe, expect, test } from "bun:test";
import { actTiming } from "pixelfx";
import { KEPT_EFFECTS } from "../kept-effects.js";
import { BUDGETS } from "../budgets.js";
import { budgetVerdict } from "../budget-verdict.js";
import { measureActing } from "../measure-acting.js";
import { measureCanvas2D } from "../measure-canvas-2d.js";
import { measureThreeJs } from "../measure-three-js.js";
import { median } from "../median.js";
import { mobileProxy } from "../mobile-proxy.js";
import { validateTimingRecord } from "../validate-timing-record.js";

// Independent source of truth: Keep verdicts in evidence/02..04 reports.
const EXPECTED_KEPT = [
  "impacts/hit-flash",
  "spawn/disintegrate",
  "spawn/poof",
  "scifi/force-field",
  "scifi/jetpack",
  "ui/coin-collect",
  "pickups/collect-burst",
  "ui/crit-number",
  "ui/achievement",
  "ui/combo-counter",
  "ui/countdown",
  "transitions/crt-off",
  "transitions/glitch-wipe",
  "transitions/diamond-wipe",
].sort();

// Hit moments for acting: 02 hit/death keeps + kept effects with act data.
const EXPECTED_ACTING = [
  "impacts/hit-flash",
  "spawn/disintegrate",
  "spawn/poof",
  "scifi/force-field",
].sort();

const byId = (id: string) => KEPT_EFFECTS.find((e) => e.id === id)!;

describe("kept effect set", () => {
  test("is exactly the kept list from trials 02-04 (14, no rejects)", () => {
    expect(KEPT_EFFECTS.map((e) => e.id).sort()).toEqual(EXPECTED_KEPT);
    expect(KEPT_EFFECTS).toHaveLength(14);
    for (const rejected of [
      "impacts/blunt-hit",
      "impacts/heavy-landing",
      "spawn/dissolve-burn",
      "scifi/emp-blast",
      "scifi/glitch",
      "scifi/hologram",
      "weather/fireflies",
      "weather/clouds",
    ]) {
      expect(KEPT_EFFECTS.some((e) => e.id === rejected)).toBe(false);
    }
  });

  test("every entry has a moment, loadable meta, and acting flag", () => {
    for (const e of KEPT_EFFECTS) {
      expect(e.moment.length).toBeGreaterThan(0);
      expect(e.mod.meta.size).toHaveLength(2);
      expect(e.mod.meta.duration).toBeGreaterThan(0);
      expect(typeof e.acting).toBe("boolean");
    }
  });

  test("acting set is exactly the hit moments with act data or no-act hit/death", () => {
    expect(KEPT_EFFECTS.filter((e) => e.acting).map((e) => e.id).sort()).toEqual(EXPECTED_ACTING);
  });
});

describe("budgets, verdicts, proxy (computed, not hand-written)", () => {
  test("budgets are 1000/60 and 1000/120 ms", () => {
    expect(BUDGETS.render60Ms).toBeCloseTo(1000 / 60, 10);
    expect(BUDGETS.substep120Ms).toBeCloseTo(1000 / 120, 10);
  });

  test("verdict flips at the budget boundary", () => {
    expect(budgetVerdict(BUDGETS.substep120Ms, BUDGETS.substep120Ms)).toBe("within-budget");
    expect(budgetVerdict(BUDGETS.substep120Ms - 0.001, BUDGETS.substep120Ms)).toBe("within-budget");
    expect(budgetVerdict(BUDGETS.substep120Ms + 0.001, BUDGETS.substep120Ms)).toBe("over-budget");
  });

  test("median of odd and even samples", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 2, 3])).toBe(2.5);
    expect(() => median([])).toThrow();
  });

  test("mobile proxy is a labelled 4x multiplier, never a measurement", () => {
    const p = mobileProxy(2);
    expect(p.status).toBe("not-measured");
    expect(p.label).toBe("proxy");
    expect(p.factor).toBe(4);
    expect(p.proxyMs).toBe(8);
    expect(p.verdict).toBe(budgetVerdict(8, BUDGETS.substep120Ms));
  });
});

describe("timing records (real, cheap: reps=1, hit-flash)", () => {
  test("canvas-2d record has all required fields and derived verdicts", () => {
    const rec = measureCanvas2D("impacts/hit-flash", byId("impacts/hit-flash").mod, {}, { reps: 1 });
    expect(validateTimingRecord(rec)).toBe(true);
    expect(rec.id).toBe("impacts/hit-flash");
    expect(rec.mode).toBe("canvas-2d");
    expect(rec.steps).toBe(Math.ceil(0.5 * 120));
    expect(rec.reps).toBe(1);
    expect(rec.runsMsPerStep).toHaveLength(1);
    expect(rec.medianMsPerStep).toBe(rec.runsMsPerStep[0]);
    expect(rec.minMsPerStep).toBeLessThanOrEqual(rec.medianMsPerStep);
    expect(rec.maxMsPerStep).toBeGreaterThanOrEqual(rec.medianMsPerStep);
    expect(rec.verdictSubstep120).toBe(budgetVerdict(rec.medianMsPerStep, BUDGETS.substep120Ms));
    expect(rec.verdictRender60).toBe(budgetVerdict(rec.medianMsPerStep, BUDGETS.render60Ms));
    expect(rec.mobileProxy.status).toBe("not-measured");
    expect(rec.mobileProxy.proxyMs).toBeCloseTo(rec.medianMsPerStep * 4, 10);
  });

  test("three.js record uses 1/fps ticks, stub putImageData and needsUpdate bumps, no WebGL", () => {
    const rec = measureThreeJs("impacts/hit-flash", byId("impacts/hit-flash").mod, {}, { reps: 1 });
    expect(validateTimingRecord(rec)).toBe(true);
    expect(rec.mode).toBe("threejs");
    expect(rec.steps).toBe(Math.ceil(0.5 * 30));
    expect(rec.putImageDataCalls).toBe(rec.steps);
    expect(rec.textureVersionBumps).toBe(rec.steps);
    expect(rec.medianMsPerTick).toBeGreaterThan(0);
    expect(rec.verdictRender60).toBe(budgetVerdict(rec.medianMsPerTick, BUDGETS.render60Ms));
  });

  test("validateTimingRecord rejects missing fields", () => {
    expect(validateTimingRecord({ id: "x" } as never)).toBe(false);
    expect(validateTimingRecord(null as never)).toBe(false);
  });
});

describe("acting table", () => {
  test("covers every hit moment and derives windup/freeze/recovery from meta + frame run", () => {
    const rows = KEPT_EFFECTS.filter((e) => e.acting).map((e) => measureActing(e.id, e.mod, e.options ?? {}));
    expect(rows.map((r) => r.id).sort()).toEqual(EXPECTED_ACTING);
    for (const r of rows) {
      expect(typeof r.firstInkStep).toBe("number");
      expect(r.firstInkSec).toBeCloseTo(r.firstInkStep / 120, 10);
      expect(r.stepsRun).toBeGreaterThan(0);
      expect(Array.isArray(r.actHits)).toBe(true);
      // freeze window is derived from meta freeze, never invented
      for (const h of r.actHits) {
        expect(h.freezeFrames120).toBe(Math.round(h.freeze * 120));
      }
    }
    const hitFlash = rows.find((r) => r.id === "impacts/hit-flash")!;
    const meta = actTiming(byId("impacts/hit-flash").mod)!;
    expect(hitFlash.actWindupSec).toBe(meta.windup);
    expect(hitFlash.actRecoverySec).toBe(meta.recovery);
    expect(hitFlash.actHits).toEqual([
      expect.objectContaining({ t: 0, freeze: 0.07, freezeFrames120: Math.round(0.07 * 120) }),
    ]);
    const poof = rows.find((r) => r.id === "spawn/poof")!;
    expect(poof.actWindupSec).toBeNull();
    expect(poof.actRecoverySec).toBeNull();
    expect(poof.actHits).toEqual([]);
    // loops never terminate: no done step, no terminal transparency in one period
    const force = rows.find((r) => r.id === "scifi/force-field")!;
    expect(force.doneStep).toBeNull();
    expect(force.firstTransparentAfterInkStep).toBeNull();
  });
});
