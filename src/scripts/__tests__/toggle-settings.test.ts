import { afterEach, beforeEach, describe, expect, jest, test } from "bun:test";
import toggleSettings from "../toggle-settings";

const fakeElement = (...initial: string[]) => {
  const classes = new Set(initial);
  const attributes = new Map<string, string>();
  return {
    classes,
    attributes,
    classList: {
      add: (name: string) => classes.add(name),
      remove: (name: string) => classes.delete(name),
      contains: (name: string) => classes.has(name),
      toggle: (name: string, on: boolean) => (on ? classes.add(name) : classes.delete(name)),
    },
    setAttribute: (name: string, value: string) => attributes.set(name, value),
    getAttribute: (name: string) => attributes.get(name) ?? null,
    focus() {
      focused = this;
    },
  };
};

let modal: ReturnType<typeof fakeElement>;
let gear: ReturnType<typeof fakeElement>;
let focused: unknown;

beforeEach(() => {
  jest.useFakeTimers();
  modal = fakeElement("hidden");
  gear = fakeElement();
  focused = null;
  const elements: Record<string, unknown> = { "#settingsModal": modal, "#toggleSettings": gear };
  Object.assign(globalThis, {
    document: { querySelectorAll: (selector: string) => [elements[selector]] },
  });
});

afterEach(() => {
  jest.useRealTimers();
});

describe("toggleSettings", () => {
  test("opens at once and moves focus inside", () => {
    toggleSettings();

    expect([...modal.classes]).toEqual([]);
    expect(gear.attributes.get("aria-expanded")).toBe("true");
    expect(focused).toBe(modal);
  });

  test("closes at once for everyone else, and hides after its 120ms exit", () => {
    toggleSettings();
    toggleSettings();

    expect([...modal.classes]).toEqual(["isClosing"]);
    expect(gear.attributes.get("aria-expanded")).toBe("false");
    expect(focused).toBe(gear);

    jest.advanceTimersByTime(119);
    expect(modal.classes.has("hidden")).toBe(false);

    jest.advanceTimersByTime(1);
    expect([...modal.classes]).toEqual(["hidden"]);
  });

  test("stays open when reopened during the exit", () => {
    toggleSettings();
    toggleSettings();
    jest.advanceTimersByTime(60);
    toggleSettings();
    jest.advanceTimersByTime(1000);

    expect([...modal.classes]).toEqual([]);
    expect(gear.attributes.get("aria-expanded")).toBe("true");
  });
});
