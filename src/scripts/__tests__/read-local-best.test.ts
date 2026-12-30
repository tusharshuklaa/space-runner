import { describe, expect, test } from "bun:test";
import readLocalBest from "../read-local-best";

const storeLeaderboard = (raw: string | null) => {
  Object.assign(globalThis, {
    localStorage: { getItem: (key: string) => (key === "tsSRLB" ? raw : null) },
  });
};

describe("readLocalBest", () => {
  test("returns the highest Score on the local Leaderboard", () => {
    storeLeaderboard(JSON.stringify([{ "1": 30 }, { "2": 120 }, { "3": 50 }]));

    expect(readLocalBest()).toBe(120);
  });

  test("skips Scores made before the last Player left this device", () => {
    Object.assign(globalThis, {
      localStorage: {
        getItem: (key: string) =>
          key === "tsSRLB" ? '[{"100":900},{"200":800},{"300":40}]' : "200",
      },
    });

    expect(readLocalBest()).toBe(40);
  });

  test("returns 0 when there is no usable local data", () => {
    for (const raw of [null, "not json", "{}", "null", "[]", "[null]"]) {
      storeLeaderboard(raw);

      expect(readLocalBest()).toBe(0);
    }
  });

  test("ignores values that are not plausible Scores", () => {
    storeLeaderboard('[{"1":"900"},{"2":12.5},{"3":-4},{"4":100001},{"5":40}]');

    expect(readLocalBest()).toBe(40);
  });
});
