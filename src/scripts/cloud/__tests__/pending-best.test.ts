import { beforeEach, describe, expect, test } from "bun:test";
import pendingBest from "../pending-best";

const storage = new Map<string, string>();

beforeEach(() => {
  storage.clear();
  Object.assign(globalThis, {
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
      removeItem: (key: string) => {
        storage.delete(key);
      },
    },
  });
});

describe("pendingBest", () => {
  test("holds the highest best until a save covers it", () => {
    pendingBest.keep(90);
    pendingBest.keep(40);
    pendingBest.settle(80);

    expect(pendingBest.read()).toBe(90);

    pendingBest.settle(90);

    expect(pendingBest.read()).toBe(0);
    expect([...storage]).toEqual([]);
  });

  test("ignores a stored value that is not a plausible Score", () => {
    for (const raw of ["abc", "-4", "12.5", "100001", ""]) {
      storage.set("tsSRPB", raw);

      expect(pendingBest.read()).toBe(0);
    }
  });
});
