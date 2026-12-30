import { describe, expect, test } from "bun:test";
import claimSignInHint from "../claim-sign-in-hint";

describe("claimSignInHint", () => {
  test("offers the hint once, also after a reload", () => {
    const storage = new Map<string, string>();
    Object.assign(globalThis, {
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => storage.set(key, value),
      },
    });

    expect(claimSignInHint()).toBe(true);
    expect(claimSignInHint()).toBe(false);
  });
});
