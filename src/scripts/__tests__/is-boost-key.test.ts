import { expect, test } from "bun:test";
import isBoostKey from "../is-boost-key";

const isBoost = (key: string) => isBoostKey({ key } as KeyboardEvent);

test("Space, Up and W Boost, also with Caps Lock or Shift; other keys do not", () => {
  expect([" ", "ArrowUp", "w", "W"].map(isBoost)).toEqual([true, true, true, true]);
  expect(["Enter", "Escape", "s", "ArrowDown"].map(isBoost)).toEqual([false, false, false, false]);
});
