import { afterEach, beforeEach, describe, expect, jest, test } from "bun:test";
import endRun from "../end-run";

let page: EventTarget;
let classes: Set<string>;
let log: string[];
let reducedMotion: boolean;

const press = (key: string) => page.dispatchEvent(Object.assign(new Event("keydown"), { key }));
const end = (cause: Parameters<typeof endRun>[1], save = () => void log.push("save")) => {
  const stage = {
    classList: {
      add: (name: string) => classes.add(name),
      remove: (name: string) => classes.delete(name),
    },
  } as unknown as HTMLElement;
  endRun(stage, cause, save, () => log.push("overlay"));
};

beforeEach(() => {
  jest.useFakeTimers();
  page = new EventTarget();
  classes = new Set();
  log = [];
  reducedMotion = false;
  Object.assign(globalThis, {
    document: page,
    matchMedia: () => ({ matches: reducedMotion }),
  });
});

afterEach(() => {
  jest.useRealTimers();
});

describe("endRun", () => {
  test("saves the Score at once and shows game over 600ms after a crash", () => {
    end("crash");
    expect(log).toEqual(["save"]);
    expect([...classes]).toEqual(["isCrashing"]);

    jest.advanceTimersByTime(599);
    expect(log).toEqual(["save"]);

    jest.advanceTimersByTime(1);
    expect(log).toEqual(["save", "overlay"]);
    expect([...classes]).toEqual(["isSwallowed"]);
  });

  test("takes 280ms at the Event Horizon", () => {
    end("eventHorizon");
    expect([...classes]).toEqual(["isSwallowing"]);

    jest.advanceTimersByTime(279);
    expect(log).toEqual(["save"]);

    jest.advanceTimersByTime(1);
    expect(log).toEqual(["save", "overlay"]);
  });

  test("takes 190ms with reduced motion, whatever the cause", () => {
    reducedMotion = true;
    for (const cause of ["crash", "eventHorizon"] as const) {
      log = [];
      end(cause);
      jest.advanceTimersByTime(189);
      expect(log).toEqual(["save"]);

      jest.advanceTimersByTime(1);
      expect(log).toEqual(["save", "overlay"]);
    }
  });

  test("skips on Esc, but not in the first 190ms", () => {
    end("crash");
    jest.advanceTimersByTime(189);
    press("Escape");
    expect(log).toEqual(["save"]);

    jest.advanceTimersByTime(1);
    press("Escape");
    expect(log).toEqual(["save", "overlay"]);
    expect([...classes]).toEqual(["isSwallowed"]);
  });

  test("plays to the end however often Boost is pressed", () => {
    end("crash");
    jest.advanceTimersByTime(200);
    for (const key of [" ", "ArrowUp", "w", "W"]) press(key);
    page.dispatchEvent(new Event("click"));

    expect(log).toEqual(["save"]);
    expect([...classes]).toEqual(["isCrashing"]);
  });

  test("shows game over only once, however often it is skipped", () => {
    end("crash");
    jest.advanceTimersByTime(200);
    press("Escape");
    press("Escape");
    jest.advanceTimersByTime(1000);

    expect(log).toEqual(["save", "overlay"]);
  });

  test("still reaches game over when saving fails", () => {
    expect(() =>
      end("crash", () => {
        throw new Error("storage is full");
      }),
    ).toThrow("storage is full");

    jest.advanceTimersByTime(600);
    expect(log).toEqual(["overlay"]);
  });
});
