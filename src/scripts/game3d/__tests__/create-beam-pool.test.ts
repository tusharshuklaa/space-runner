import { describe, expect, test } from "bun:test";
import createBeamPool from "../create-beam-pool";

describe("createBeamPool", () => {
  test("pre-allocates fixed pool, reuses exact object instances across acquire/release, and resets cleanly", () => {
    const pool = createBeamPool(2);
    expect(pool.items).toHaveLength(2);
    expect(pool.items.every((b) => !b.active)).toBe(true);

    const a = pool.acquire(70, 10, 1.2, 3, 6);
    const b = pool.acquire(105, 10, 1.2, 4, 7);
    expect(a).not.toBeNull();
    expect(b).not.toBeNull();
    expect(pool.acquire(140, 10, 1.2, 2, 5)).toBeNull();

    expect(a!.active).toBe(true);
    expect(a!.z).toBe(70);
    expect(a!.gapBottom).toBe(3);
    expect(a!.gapTop).toBe(6);
    expect(a!.cleared).toBe(false);

    const firstRef = a;
    pool.release(a!);
    expect(firstRef!.active).toBe(false);

    const reused = pool.acquire(140, 10, 1.2, 5, 8);
    expect(reused).toBe(firstRef);
    expect(reused!.active).toBe(true);
    expect(reused!.z).toBe(140);
    expect(reused!.gapBottom).toBe(5);
    expect(reused!.gapTop).toBe(8);
    expect(reused!.cleared).toBe(false);
    expect(reused!.id).toBeGreaterThan(b!.id);

    pool.reset();
    expect(pool.items.every((item) => !item.active && !item.cleared)).toBe(true);
    expect(pool.items[0]).toBe(firstRef!);
  });
});
