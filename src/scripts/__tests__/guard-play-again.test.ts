import { afterEach, beforeEach, expect, spyOn, test } from "bun:test";
import guardPlayAgain from "../guard-play-again";

let page: EventTarget;
let button: EventTarget;
let runs: number;
let now: ReturnType<typeof spyOn>;

const fire = (target: EventTarget, type: string, at: number, init = {}) => {
  const event = Object.assign(new Event(type), init);
  Object.defineProperty(event, "timeStamp", { value: at });
  target.dispatchEvent(event);
};
const click = (at: number) => fire(button, "click", at);
const tap = (at: number, heldMs = 20) => {
  fire(page, "pointerdown", at);
  fire(page, "pointerup", at + heldMs);
  click(at + heldMs);
};
const space = (at: number, heldMs = 20) => {
  fire(page, "keydown", at, { key: " " });
  for (let ms = 300; ms < heldMs; ms += 30)
    fire(page, "keydown", at + ms, { key: " ", repeat: true });
  fire(page, "keyup", at + heldMs, { key: " " });
  click(at + heldMs);
};
const enter = (at: number, repeat = false) => {
  fire(page, "keydown", at, { key: "Enter", repeat });
  click(at);
};
const gameOver = (at: number) => {
  now.mockReturnValue(at);
  guardPlayAgain(button as HTMLElement);
};

beforeEach(() => {
  page = new EventTarget();
  button = new EventTarget();
  runs = 0;
  now = spyOn(performance, "now");
  Object.assign(globalThis, { document: page });
  button.addEventListener("click", () => runs++);
});

afterEach(() => {
  now.mockRestore();
});

for (const [name, press] of Object.entries({ tap, space, enter })) {
  test(`${name}: starts one Run from 400ms after game over, not before`, () => {
    gameOver(1000);
    press(1399);
    expect(runs).toBe(0);

    gameOver(5000);
    press(5400);
    expect(runs).toBe(1);
  });

  test(`${name}: each ignored press asks for a new pause`, () => {
    gameOver(1000);
    for (let at = 1100; at < 3000; at += 370) press(at);
    expect(runs).toBe(0);

    press(3500);
    expect(runs).toBe(1);
  });
}

test("Boost keys that cannot press the button still count", () => {
  gameOver(1000);
  fire(page, "keydown", 1500, { key: "w" });
  tap(1700);
  expect(runs).toBe(0);
});

test("other keys do not count", () => {
  gameOver(1000);
  fire(page, "keydown", 1500, { key: "Tab" });
  enter(1600);
  expect(runs).toBe(1);
});

test("a key held since the Run never starts one", () => {
  gameOver(1000);
  for (let at = 1500; at < 4000; at += 30) enter(at, true);
  expect(runs).toBe(0);
});

test("a leftover press stays one however late it is released", () => {
  gameOver(1000);
  tap(1200, 900);
  space(2200, 900);
  expect(runs).toBe(0);
});

test("a slow press after the pause starts a Run", () => {
  gameOver(1000);
  space(1500, 900);
  expect(runs).toBe(1);
});

test("a click with no press, as from a screen reader, works after the pause", () => {
  gameOver(1000);
  tap(1200);
  click(1500);
  click(1850);
  expect(runs).toBe(0);

  click(2250);
  expect(runs).toBe(1);
});
