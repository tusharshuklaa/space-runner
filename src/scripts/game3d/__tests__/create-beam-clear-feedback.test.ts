import { afterEach, beforeEach, describe, expect, jest, test } from "bun:test";
import createBeamClearFeedback from "../create-beam-clear-feedback";

const makeStage = () => {
  const classes = new Set<string>();
  return {
    offsetWidth: 0,
    classList: {
      add: (c: string) => classes.add(c),
      remove: (c: string) => classes.delete(c),
      contains: (c: string) => classes.has(c),
    },
  } as unknown as HTMLElement;
};

describe("createBeamClearFeedback", () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test("triggers strip class and projected +10 animation, cancels cleanly on retrigger/clear, and respects reduced motion", () => {
    const calls: {
      keyframes: Keyframe[];
      options: KeyframeAnimationOptions;
      cancelled: boolean;
    }[] = [];
    const stage = makeStage();
    const pop = {
      animate: (keyframes: Keyframe[], options: KeyframeAnimationOptions) => {
        const entry = { keyframes, options, cancelled: false };
        calls.push(entry);
        return {
          cancel: () => {
            entry.cancelled = true;
          },
        } as Animation;
      },
    } as unknown as HTMLElement;

    const feedback = createBeamClearFeedback(stage, pop);
    feedback.trigger(120.4, 240.6, false);

    expect(stage.classList.contains("isCleared3d")).toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0].keyframes[0]).toEqual({
      transform: "translate(120px, 241px)",
      opacity: 1,
      offset: 0,
    });
    expect(calls[0].keyframes[2]).toEqual({
      transform: "translate(120px, 217px)",
      opacity: 0,
      offset: 1,
    });
    expect(calls[0].options).toEqual({ duration: 480, easing: "steps(8)", fill: "none" });

    // Strip clears at 120ms, pop stays active until 480ms.
    jest.advanceTimersByTime(120);
    expect(stage.classList.contains("isCleared3d")).toBe(false);
    expect(calls[0].cancelled).toBe(false);

    // Retrigger cancels previous animation and restarts cleanly.
    feedback.trigger(80, 100, true);
    expect(calls[0].cancelled).toBe(true);
    expect(stage.classList.contains("isCleared3d")).toBe(false);
    expect(calls[1].keyframes[0]).toEqual({ transform: "translate(80px, 100px)", opacity: 1 });
    expect(calls[1].keyframes[1]).toEqual({ transform: "translate(80px, 100px)", opacity: 1 });
    expect(calls[1].options.easing).toBe("steps(1)");

    jest.advanceTimersByTime(480);
    expect(calls[1].cancelled).toBe(true);

    // Explicit clear removes strip and cancels pending pop immediately.
    feedback.trigger(10, 20, false);
    feedback.clear();
    expect(stage.classList.contains("isCleared3d")).toBe(false);
    expect(calls[2].cancelled).toBe(true);
  });

  test("pauses and resumes active strip and WAAPI pop timers cleanly", () => {
    const states: { paused: number; played: number; cancelled: number }[] = [];
    const stage = makeStage();
    const pop = {
      animate: () => {
        const s = { paused: 0, played: 0, cancelled: 0 };
        states.push(s);
        return {
          pause: () => {
            s.paused += 1;
          },
          play: () => {
            s.played += 1;
          },
          cancel: () => {
            s.cancelled += 1;
          },
        } as Animation;
      },
    } as unknown as HTMLElement;

    const feedback = createBeamClearFeedback(stage, pop);
    feedback.trigger(50, 60, false);
    jest.advanceTimersByTime(50);

    feedback.setPaused(true);
    expect(states[0].paused).toBe(1);
    expect(stage.classList.contains("isCleared3d")).toBe(false);
    jest.advanceTimersByTime(1000);
    expect(states[0].cancelled).toBe(0);

    feedback.setPaused(false);
    expect(states[0].played).toBe(1);
    expect(stage.classList.contains("isCleared3d")).toBe(true);

    jest.advanceTimersByTime(70);
    expect(stage.classList.contains("isCleared3d")).toBe(false);
    expect(states[0].cancelled).toBe(0);

    jest.advanceTimersByTime(360);
    expect(states[0].cancelled).toBe(1);
  });
});
