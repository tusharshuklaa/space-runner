import { beforeEach, describe, expect, test } from "bun:test";
import showGameOverInfo from "../show-game-over-info";

const fakeElement = () => {
  const classes = new Set<string>();
  return {
    textContent: "",
    attributes: {} as Record<string, string>,
    setAttribute(name: string, value: string) {
      this.attributes[name] = value;
    },
    classList: {
      add: (name: string) => classes.add(name),
      remove: (name: string) => classes.delete(name),
      contains: (name: string) => classes.has(name),
      toggle: (name: string, on: boolean) => (on ? classes.add(name) : classes.delete(name)),
    },
  };
};

let elements: Map<string, ReturnType<typeof fakeElement>>;
const el = (selector: string) => {
  const found = elements.get(selector) ?? fakeElement();
  elements.set(selector, found);
  return found;
};

beforeEach(() => {
  elements = new Map();
  el("#gameOverInfo").classList.add("hidden");
  Object.assign(globalThis, {
    document: { querySelectorAll: (selector: string) => [el(selector)] },
  });
});

const bestLine = () => [
  el("#bestLine").textContent,
  el("#bestLine").classList.contains("isNewBest"),
];

describe("showGameOverInfo", () => {
  test("swaps the start info for the final Score and offers another Run", () => {
    showGameOverInfo(30, 120);

    expect(el("#startInfo").classList.contains("hidden")).toBe(true);
    expect(el("#gameOverInfo").classList.contains("hidden")).toBe(false);
    expect(el("#lastScore").textContent).toBe("30");
    expect(el("#startGameBtn").textContent).toBe("Play Again");
  });

  test("shows the standing best when the Run did not beat it", () => {
    showGameOverInfo(120, 120);

    expect(bestLine()).toEqual(["Best 120", false]);
  });

  test("celebrates a Score above the old best, then stops on the next Run", () => {
    showGameOverInfo(130, 120);
    expect(bestLine()).toEqual(["New Best", true]);

    showGameOverInfo(10, 130);
    expect(bestLine()).toEqual(["Best 130", false]);
  });

  test("does not celebrate a first Run of 0", () => {
    showGameOverInfo(0, 0);

    expect(bestLine()).toEqual(["Best 0", false]);
  });
});
