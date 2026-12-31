import { describe, expect, test } from "bun:test";
import { getReadableDate, getSortedScore } from "../util";

describe("getSortedScore", () => {
  test("sorts scores in descending order", () => {
    const scores: ITopScore[] = [{ "1": 10 }, { "2": 30 }, { "3": 20 }];

    expect(getSortedScore(scores).map((score) => Object.values(score)[0])).toEqual([30, 20, 10]);
  });
});

describe("getReadableDate", () => {
  test("formats a valid timestamp as a localized date", () => {
    const timestamp = Date.UTC(2026, 0, 15);

    expect(getReadableDate(timestamp)).toBe(new Date(timestamp).toLocaleDateString());
  });

  test("falls back for an invalid timestamp", () => {
    expect(getReadableDate(Number.NaN)).toBe("A few days ago!");
    expect(getReadableDate(1e20)).toBe("A few days ago!");
  });
});
