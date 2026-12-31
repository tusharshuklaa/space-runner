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
});
