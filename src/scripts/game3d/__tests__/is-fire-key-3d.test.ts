import { describe, expect, test } from "bun:test";
import isFireKey3d from "../is-fire-key-3d";

const keyEvent = (key: string, repeat = false) => ({ key, repeat }) as KeyboardEvent;

describe("isFireKey3d", () => {
  test("accepts Space, f, and F when not repeating", () => {
    expect(isFireKey3d(keyEvent(" "))).toBe(true);
    expect(isFireKey3d(keyEvent("f"))).toBe(true);
    expect(isFireKey3d(keyEvent("F"))).toBe(true);
  });

  test("rejects repeated fire keys", () => {
    expect(isFireKey3d(keyEvent(" ", true))).toBe(false);
    expect(isFireKey3d(keyEvent("f", true))).toBe(false);
    expect(isFireKey3d(keyEvent("F", true))).toBe(false);
  });

  test("rejects Boost keys and unrelated keys", () => {
    expect(isFireKey3d(keyEvent("ArrowUp"))).toBe(false);
    expect(isFireKey3d(keyEvent("w"))).toBe(false);
    expect(isFireKey3d(keyEvent("W"))).toBe(false);
    expect(isFireKey3d(keyEvent("Enter"))).toBe(false);
    expect(isFireKey3d(keyEvent("Escape"))).toBe(false);
  });
});
