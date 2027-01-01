import { beforeEach, expect, test } from "bun:test";
import recordRun from "../record-run";
import Score from "../Score";

const fakeElement = () => {
  const classes = new Set<string>();
  return {
    textContent: "",
    innerHTML: "",
    replaceChildren() {},
    append() {},
    setAttribute() {},
    classList: {
      add: (name: string) => classes.add(name),
      remove: (name: string) => classes.delete(name),
      toggle: (name: string, on: boolean) => (on ? classes.add(name) : classes.delete(name)),
    },
  };
};

let elements: Map<string, ReturnType<typeof fakeElement>>;
let isFull: boolean;
const el = (selector: string) => {
  const found = elements.get(selector) ?? fakeElement();
  elements.set(selector, found);
  return found;
};

beforeEach(() => {
  elements = new Map();
  isFull = false;
  Object.assign(globalThis, {
    document: {
      querySelectorAll: (selector: string) => [el(selector)],
      createElement: () => fakeElement(),
    },
    localStorage: {
      getItem: (key: string) => (key === "tsSRLB" ? '[{"1":20}]' : null),
      setItem: () => {
        if (isFull) throw new Error("storage is full");
      },
    },
  });
});

const deviceScores = () => {
  const scores = new Score();
  scores.updateLeaderboard();
  return scores;
};

test("compares the Run with the best from before it, and saves it", () => {
  recordRun(deviceScores(), 30);

  expect(el("#bestLine").textContent).toBe("New Best");
  expect(el("#tScore").textContent).toBe("30");
});

test("shows the Score and the old best when saving fails", () => {
  isFull = true;

  expect(() => recordRun(deviceScores(), 10)).toThrow("storage is full");

  expect(el("#lastScore").textContent).toBe("10");
  expect(el("#bestLine").textContent).toBe("Best 20");
  expect(el("#startGameBtn").textContent).toBe("Play Again");
});
