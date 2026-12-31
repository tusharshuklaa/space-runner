import { describe, expect, test } from "bun:test";
import isBoostKey3d from "../is-boost-key-3d";

const keyEvent = (key: string, repeat = false) => ({ key, repeat }) as KeyboardEvent;

describe("isBoostKey3d", () => {
  test("accepts ArrowUp, w, and W when not repeated", () => {
    expect(isBoostKey3d(keyEvent("ArrowUp"))).toBe(true);
    expect(isBoostKey3d(keyEvent("w"))).toBe(true);
    expect(isBoostKey3d(keyEvent("W"))).toBe(true);
  });

  test("rejects Space, repeated holds, and unrelated keys", () => {
    expect(isBoostKey3d(keyEvent(" "))).toBe(false);
    expect(isBoostKey3d(keyEvent("ArrowUp", true))).toBe(false);
    expect(isBoostKey3d(keyEvent("w", true))).toBe(false);
    expect(isBoostKey3d(keyEvent("Escape"))).toBe(false);
    expect(isBoostKey3d(keyEvent("Enter"))).toBe(false);
  });
});
