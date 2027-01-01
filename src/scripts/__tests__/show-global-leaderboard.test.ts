import { beforeEach, describe, expect, test } from "bun:test";
import showGlobalLeaderboard from "../show-global-leaderboard";

const fakeElement = () => {
  const classes = new Set<string>();
  return {
    textContent: "",
    title: "",
    children: [] as { textContent: string }[],
    tabIndex: -1,
    classList: {
      remove: (name: string) => classes.delete(name),
      add: (name: string) => classes.add(name),
      contains: (name: string) => classes.has(name),
    },
    replaceChildren(...children: { textContent: string }[]) {
      this.children = children;
    },
    append(...children: { textContent: string }[]) {
      this.textContent += children.map((child) => child.textContent).join("");
      this.children.push(...children);
    },
  };
};

let elements: Record<string, ReturnType<typeof fakeElement>>;

beforeEach(() => {
  elements = {
    "#boards": fakeElement(),
    "#leaderboard": fakeElement(),
    "#globalBoard": fakeElement(),
    "#globalScores": fakeElement(),
    "#globalStatus": fakeElement(),
  };
  elements["#globalBoard"].classList.add("hidden");
  elements["#leaderboard"].replaceChildren({ textContent: "local 40" });

  Object.assign(globalThis, {
    document: {
      querySelectorAll: (selector: string) => [elements[selector]],
      createElement: () => fakeElement(),
    },
  });
});

const rows = () => elements["#globalScores"].children.map((row) => row.textContent);
const status = () => elements["#globalStatus"].textContent;
const answer = (...scores: number[]) =>
  Promise.resolve(scores.map((score) => ({ displayName: "Pilot", score })));
const saved = Promise.resolve();

describe("showGlobalLeaderboard", () => {
  test("shows loading, then the Scores in the order received", async () => {
    const shown = showGlobalLeaderboard(saved, () => answer(90, 50, 50));

    expect(elements["#globalBoard"].classList.contains("hidden")).toBe(false);
    expect(status()).toBe("Loading...");
    await shown;

    expect(rows()).toEqual(["Pilot — 90", "Pilot — 50", "Pilot — 50"]);
    expect(status()).toBe("");
  });

  test("says so when nobody is ranked yet", async () => {
    await showGlobalLeaderboard(saved, () => answer());

    expect(status()).toBe("No global scores yet.");
  });

  test("drops the old rows as soon as it refreshes", async () => {
    await showGlobalLeaderboard(saved, () => answer(10));

    const shown = showGlobalLeaderboard(saved, () => answer(20));

    expect(rows()).toEqual([]);
    expect(status()).toBe("Loading...");
    await shown;
    expect(rows()).toEqual(["Pilot — 20"]);
  });

  test("reads only after the Personal Best write settles, even if it failed", async () => {
    let fail = (_: Error) => {};
    const write = new Promise((_, reject) => {
      fail = reject;
    });
    let reads = 0;
    const shown = showGlobalLeaderboard(write, () => {
      reads++;
      return answer(70);
    });
    await Bun.sleep(5);
    expect(reads).toBe(0);

    fail(new Error("publish failed"));
    await shown;

    expect(rows()).toEqual(["Pilot — 70"]);
  });

  test("ignores an older response that arrives last", async () => {
    let release = () => {};
    const slow = new Promise<void>((resolve) => {
      release = resolve;
    });
    const older = showGlobalLeaderboard(saved, () => slow.then(() => answer(10)));

    await showGlobalLeaderboard(saved, () => answer(20));
    release();
    await older;

    expect(rows()).toEqual(["Pilot — 20"]);
  });

  test("reports a failed read and leaves the local scores alone", async () => {
    await showGlobalLeaderboard(saved, () => answer(10));

    await showGlobalLeaderboard(saved, () => Promise.reject(new Error("offline")));

    expect(status()).toBe("Global scores unavailable.");
    expect(rows()).toEqual([]);
    expect(elements["#leaderboard"].children).toEqual([{ textContent: "local 40" }]);
  });

  test("gives up on a read that never answers", async () => {
    await showGlobalLeaderboard(saved, () => new Promise(() => {}), 5);

    expect(status()).toBe("Global scores unavailable.");
  });

  test("stays hidden when there is no cloud", async () => {
    await showGlobalLeaderboard(saved, null);

    expect(elements["#globalBoard"].classList.contains("hidden")).toBe(true);
  });
});
