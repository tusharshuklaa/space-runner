import { beforeEach, describe, expect, test } from "bun:test";
import Score from "../Score";

const elements = new Map<string, { textContent: string; innerHTML: string }>();
const storage = new Map<string, string>();

beforeEach(() => {
  elements.clear();
  elements.set("#tScore", { textContent: "", innerHTML: "" });
  elements.set("#leaderboard", { textContent: "", innerHTML: "" });
  storage.clear();

  Object.assign(globalThis, {
    document: {
      querySelectorAll: (selector: string) => {
        const el = elements.get(selector);
        return el ? [el] : [];
      },
    },
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
      removeItem: (key: string) => {
        storage.delete(key);
      },
    },
  });
});

const scoresFromStorage = () =>
  (JSON.parse(storage.get("tsSRLB") || "[]") as Array<Record<string, number>>).map(
    (score) => Object.values(score)[0],
  );

describe("Score", () => {
  test("keeps only the top five scores in descending order", () => {
    const score = new Score();

    for (const value of [10, 30, 20, 60, 50, 40, 5]) {
      score.save(value);
    }

    expect(scoresFromStorage()).toEqual([60, 50, 40, 30, 20]);
    expect(elements.get("#tScore")?.textContent).toBe("60");
  });

  test("holds a Run below the top five as pending best", () => {
    storage.set("tsSRLB", JSON.stringify([60, 50, 40, 30, 20].map((s) => ({ [s]: s }))));
    const score = new Score();
    score.updateLeaderboard();

    score.save(10);

    expect(storage.get("tsSRPB")).toBe("10");
  });

  test("holds no implausible Score as pending best", () => {
    for (const value of [0, Number.NaN, -4, 12.5, 100_001]) {
      new Score().save(value);
    }

    expect(storage.has("tsSRPB")).toBe(false);
  });

  test("ignores zero and non-numeric scores", () => {
    const score = new Score();

    score.save(0);
    score.save(Number.NaN);

    expect(storage.has("tsSRLB")).toBe(false);
  });

  test("skips stored entries that are not a plausible Score", () => {
    for (const raw of ["not json", "{}", "[null]"]) {
      storage.set("tsSRLB", raw);

      new Score().updateLeaderboard();

      expect(elements.get("#leaderboard")?.innerHTML).toBe("");
    }
    storage.set("tsSRLB", '[{"1":"<img src=x>"},{"2":40}]');

    new Score().updateLeaderboard();

    expect(elements.get("#tScore")?.textContent).toBe("40");
    expect(elements.get("#leaderboard")?.innerHTML).not.toContain("<img");
  });

  test("renders a leaderboard loaded from storage", () => {
    storage.set("tsSRLB", JSON.stringify([{ "1": 10 }, { "2": 50 }, { "3": 30 }]));
    const score = new Score();

    score.updateLeaderboard();

    expect(elements.get("#tScore")?.textContent).toBe("50");
    expect(elements.get("#leaderboard")?.innerHTML).toContain("<span>50</span>");
  });

  test("renders a row as Score then date, with no filler between them", () => {
    storage.set("tsSRLB", JSON.stringify([{ corrupt: 100_000 }]));

    new Score().updateLeaderboard();

    expect(elements.get("#leaderboard")?.innerHTML).toBe(
      '<li class="lbScore"><span>100000</span><span class="lbDate">A few days ago!</span></li>',
    );
  });

  test("knows the best Score on this device, before and after a save", () => {
    storage.set("tsSRLB", JSON.stringify([{ "1": 10 }, { "2": 50 }]));
    const score = new Score();
    expect(score.best).toBe(0);

    score.updateLeaderboard();
    expect(score.best).toBe(50);

    score.save(70);
    expect(score.best).toBe(70);
  });

  test("shows 0 as the best when the board is empty", () => {
    new Score().updateLeaderboard();

    expect(elements.get("#tScore")?.textContent).toBe("0");
  });
});
