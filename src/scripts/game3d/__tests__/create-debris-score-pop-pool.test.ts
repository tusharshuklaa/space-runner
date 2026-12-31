import { afterEach, beforeEach, describe, expect, jest, test } from "bun:test";
import createDebrisScorePopPool from "../create-debris-score-pop-pool";

interface AnimCall {
  keyframes: Keyframe[];
  options: KeyframeAnimationOptions;
  cancelled: boolean;
  paused?: number;
  played?: number;
}

const makeMockElement = (tag: string, calls: AnimCall[]) => {
  const attributes = new Map<string, string>();
  return {
    tagName: tag.toUpperCase(),
    className: "",
    textContent: "",
    attributes,
    setAttribute(name: string, value: string) {
      attributes.set(name, value);
    },
    remove() {},
    animate(keyframes: Keyframe[], options: KeyframeAnimationOptions) {
      const entry: AnimCall = { keyframes, options, cancelled: false };
      calls.push(entry);
      return {
        cancel: () => {
          entry.cancelled = true;
        },
        pause: () => {
          entry.paused = (entry.paused ?? 0) + 1;
        },
        play: () => {
          entry.played = (entry.played ?? 0) + 1;
        },
      } as Animation;
    },
  } as unknown as HTMLElement;
};

describe("createDebrisScorePopPool", () => {
  const prevDocument = globalThis.document;
  let calls: AnimCall[];
  let created: HTMLElement[];

  beforeEach(() => {
    jest.useFakeTimers();
    calls = [];
    created = [];
    Object.assign(globalThis, {
      document: {
        createElement: (tag: string) => {
          const el = makeMockElement(tag, calls);
          created.push(el);
          return el;
        },
      },
    });
  });

  afterEach(() => {
    Object.assign(globalThis, { document: prevDocument });
    jest.useRealTimers();
  });

  test("delays +5 pop to 70ms, rises 16px over 400ms in steps(8), honors reduced motion, and clears cleanly", () => {
    const container = {
      appendChild: () => {},
    } as unknown as HTMLElement;
    const pool = createDebrisScorePopPool(container, 2);

    expect(created).toHaveLength(2);
    expect(created[0].className).toContain("scorePopDebris3d");

    pool.trigger(140.4, 210.6, false, 5);
    expect(created[0].textContent).toBe("+5");
    expect(calls).toHaveLength(0);

    jest.advanceTimersByTime(69);
    expect(calls).toHaveLength(0);

    jest.advanceTimersByTime(1);
    expect(calls).toHaveLength(1);
    expect(calls[0].keyframes[0]).toEqual({
      transform: "translate(140px, 211px)",
      opacity: 1,
      offset: 0,
    });
    expect(calls[0].keyframes[2]).toEqual({
      transform: "translate(140px, 195px)",
      opacity: 0,
      offset: 1,
    });
    expect(calls[0].options).toEqual({ duration: 400, easing: "steps(8)", fill: "none" });

    // Reduced motion holds still for 400ms starting at 70ms.
    pool.trigger(90, 120, true, 10);
    expect(created[1].textContent).toBe("+10");
    jest.advanceTimersByTime(70);
    expect(calls).toHaveLength(2);
    expect(calls[1].keyframes[0]).toEqual({ transform: "translate(90px, 120px)", opacity: 1 });
    expect(calls[1].keyframes[1]).toEqual({ transform: "translate(90px, 120px)", opacity: 1 });
    expect(calls[1].options).toEqual({ duration: 400, easing: "steps(1)", fill: "none" });

    // Clear cancels running animations and pending delayed triggers.
    pool.trigger(30, 40, false, 5);
    pool.clear();
    expect(calls[0].cancelled).toBe(true);
    expect(calls[1].cancelled).toBe(true);
    jest.advanceTimersByTime(500);
    expect(calls).toHaveLength(2);
  });

  test("pauses and resumes delayed and active +5 pops without losing remaining time", () => {
    const container = { appendChild: () => {} } as unknown as HTMLElement;
    const pool = createDebrisScorePopPool(container, 2);

    // Pause during 70ms delay window.
    pool.trigger(10, 20, false, 5);
    jest.advanceTimersByTime(30);
    pool.setPaused(true);
    jest.advanceTimersByTime(500);
    expect(calls).toHaveLength(0);

    pool.setPaused(false);
    jest.advanceTimersByTime(39);
    expect(calls).toHaveLength(0);
    jest.advanceTimersByTime(1);
    expect(calls).toHaveLength(1);

    // Pause during 400ms active animation window.
    jest.advanceTimersByTime(100);
    pool.setPaused(true);
    expect(calls[0].paused).toBe(1);
    jest.advanceTimersByTime(1000);
    expect(calls[0].cancelled).toBe(false);

    pool.setPaused(false);
    expect(calls[0].played).toBe(1);
    jest.advanceTimersByTime(299);
    expect(calls[0].cancelled).toBe(false);
    jest.advanceTimersByTime(1);
    expect(calls[0].cancelled).toBe(true);
  });
});
