import { expect, test } from "bun:test";
import isLeftoverPress from "../is-leftover-press";

const press = (key: string, timeStamp: number, repeat = false) =>
  isLeftoverPress({ key, timeStamp, repeat } as KeyboardEvent, 1000);

test("Space and Enter are leftovers for 400ms after game over shows", () => {
  for (const key of [" ", "Enter"]) {
    expect(press(key, 1000)).toBe(true);
    expect(press(key, 1399)).toBe(true);
    expect(press(key, 1400)).toBe(false);
  }
});

test("a held key stays a leftover", () => {
  expect(press(" ", 9000, true)).toBe(true);
});

test("keys that do not press a button are left alone", () => {
  expect(press("Tab", 1000)).toBe(false);
  expect(press("Tab", 9000, true)).toBe(false);
});
