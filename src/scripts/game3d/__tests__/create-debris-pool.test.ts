import { describe, expect, test } from "bun:test";
import createDebrisPool from "../create-debris-pool";

describe("createDebrisPool", () => {
  test("allocates a fixed pool, reuses released slots, and resets cleanly", () => {
    const pool = createDebrisPool(2);
    expect(pool.items).toHaveLength(2);
    expect(pool.items.every((item) => !item.active)).toBe(true);

    const first = pool.acquire(0, 4, 40, 0.7);
    const second = pool.acquire(0, 8, 60, 0.7);
    expect(first).not.toBeNull();
    expect(second).not.toBeNull();
    expect(first?.id).toBe(1);
    expect(second?.id).toBe(2);
    expect(pool.acquire(0, 6, 80, 0.7)).toBeNull();

    pool.release(first!);
    expect(first?.active).toBe(false);

    const reused = pool.acquire(0, 5, 70, 0.8);
    expect(reused).toBe(first);
    expect(reused?.id).toBe(3);
    expect(reused?.y).toBe(5);
    expect(reused?.z).toBe(70);
    expect(reused?.radius).toBe(0.8);

    pool.reset();
    expect(pool.items.every((item) => !item.active && item.id === 0)).toBe(true);
    expect(pool.acquire(0, 3, 50, 0.7)?.id).toBe(1);
  });
});
