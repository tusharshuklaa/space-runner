import { describe, expect, test } from "bun:test";
import createProjectilePool from "../create-projectile-pool";

describe("createProjectilePool", () => {
  test("allocates a fixed pool, reuses released slots, and resets cleanly", () => {
    const pool = createProjectilePool(2);
    expect(pool.items).toHaveLength(2);
    expect(pool.items.every((item) => !item.active)).toBe(true);

    const first = pool.acquire(0, 4, 1, 65, 0.35);
    const second = pool.acquire(0, 6, 2, 65, 0.35);
    expect(first?.id).toBe(1);
    expect(second?.id).toBe(2);
    expect(pool.acquire(0, 5, 3, 65, 0.35)).toBeNull();

    pool.release(first!);
    const reused = pool.acquire(0, 7, 4, 70, 0.4);
    expect(reused).toBe(first);
    expect(reused?.id).toBe(3);
    expect(reused?.y).toBe(7);
    expect(reused?.z).toBe(4);
    expect(reused?.speed).toBe(70);
    expect(reused?.radius).toBe(0.4);

    pool.reset();
    expect(pool.items.every((item) => !item.active && item.id === 0)).toBe(true);
    expect(pool.acquire(0, 3, 0, 65, 0.35)?.id).toBe(1);
  });
});
