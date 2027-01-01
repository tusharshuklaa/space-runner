import { beforeEach, describe, expect, test } from "bun:test";
import Score from "../Score";

type FakeElement = {
  textContent: string;
  className: string;
  children: FakeElement[];
  replaceChildren(...children: FakeElement[]): void;
  append(...children: FakeElement[]): void;
};

const fakeElement = (): FakeElement => ({
  textContent: "",
  className: "",
  children: [],
  replaceChildren(...children) {
    this.children = children;
  },
  append(...children) {
    this.children.push(...children);
  },
});

const elements = new Map<string, FakeElement>();
const storage = new Map<string, string>();

beforeEach(() => {
  elements.clear();
  elements.set("#tScore", fakeElement());
  elements.set("#leaderboard", fakeElement());
  storage.clear();

  Object.assign(globalThis, {
    document: {
      querySelectorAll: (selector: string) => {
        const el = elements.get(selector);
        return el ? [el] : [];
      },
      createElement: () => fakeElement(),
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

      expect(elements.get("#leaderboard")?.children).toEqual([]);
    }
    storage.set("tsSRLB", '[{"1":"<img src=x>"},{"2":40}]');

    new Score().updateLeaderboard();

    expect(elements.get("#tScore")?.textContent).toBe("40");
    expect(elements.get("#leaderboard")?.children[0]?.children[0]?.textContent).toMatch(
      /^Guest-\d{6}$/,
    );
  });

  test("renders a leaderboard loaded from storage", () => {
    storage.set("tsSRLB", JSON.stringify([{ "1": 10 }, { "2": 50 }, { "3": 30 }]));
    const score = new Score();

    score.updateLeaderboard();

    expect(elements.get("#tScore")?.textContent).toBe("50");
    expect(elements.get("#leaderboard")?.children[0]?.children[1]?.textContent).toBe("50");
  });

  test("renders a row as name, Score, then date", () => {
    storage.set("tsSRLB", JSON.stringify([{ corrupt: 100_000 }]));

    new Score().updateLeaderboard();

    const row = elements.get("#leaderboard")?.children[0];
    expect(row?.className).toBe("lbScore");
    expect(row?.children.map(({ textContent }) => textContent)).toEqual([
      storage.get("tsSRLN")!,
      "100000",
      "A few days ago!",
    ]);
  });

  test("stores one generated Guest nickname and shows it beside existing Scores", () => {
    storage.set("tsSRLB", JSON.stringify([{ "1": 40 }, { "2": 30 }]));
    const realRandom = Math.random;
    Math.random = () => 0;

    try {
      new Score().updateLeaderboard();

      expect(storage.get("tsSRLN")).toBe("Guest-000000");
      expect(
        elements.get("#leaderboard")?.children.map((row) => row.children[0]?.textContent),
      ).toEqual(["Guest-000000", "Guest-000000"]);

      new Score().updateLeaderboard();
      expect(storage.get("tsSRLN")).toBe("Guest-000000");
    } finally {
      Math.random = realRandom;
    }
  });

  test("updates the current local name without changing stored Scores", () => {
    storage.set("tsSRLB", JSON.stringify([{ "1": 40 }, { "2": 30 }]));
    const score = new Score();
    score.updateLeaderboard();
    const storedScores = storage.get("tsSRLB");

    score.setLocalName("Star Pilot");

    expect(
      elements.get("#leaderboard")?.children.map((row) => row.children[0]?.textContent),
    ).toEqual(["Star Pilot", "Star Pilot"]);
    expect(storage.get("tsSRLB")).toBe(storedScores);
  });

  test("renders a name containing markup as text", () => {
    storage.set("tsSRLB", JSON.stringify([{ "1": 40 }]));
    const score = new Score();
    score.setLocalName("<img src=x onerror=alert(1)>");

    expect(elements.get("#leaderboard")?.children[0]?.children[0]?.textContent).toBe(
      "<img src=x onerror=alert(1)>",
    );
  });

  test("knows this device's best, before and after a save", () => {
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

  test("falls back to a generated Guest name when reading the stored name throws", () => {
    storage.set("tsSRLB", JSON.stringify([{ "1": 40 }]));
    const realGetItem = localStorage.getItem;
    localStorage.getItem = (key: string) => {
      if (key === "tsSRLN") throw new Error("blocked");
      return realGetItem(key);
    };

    try {
      new Score().updateLeaderboard();

      expect(elements.get("#leaderboard")?.children[0]?.children[0]?.textContent).toMatch(
        /^Guest-\d{6}$/,
      );
    } finally {
      localStorage.getItem = realGetItem;
    }
  });
});
