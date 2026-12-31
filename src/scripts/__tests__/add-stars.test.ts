import { expect, test } from "bun:test";
import addStars from "../add-stars";

test("fills a canvas of whole logical pixels with stars that stay inside it", () => {
  const stars: number[][] = [];
  const canvas = {
    width: 0,
    height: 0,
    style: { width: "" },
    getContext: () => ({ fillRect: (...star: number[]) => stars.push(star) }),
  };
  Object.assign(globalThis, {
    // 5% of 800 is 40px for 16 logical pixels, so each is 3 screen pixels.
    window: Object.assign(new EventTarget(), {
      innerWidth: 1280,
      innerHeight: 800,
      getComputedStyle: () => ({ getPropertyValue: () => "" }),
    }),
    document: {},
  });

  addStars(canvas as unknown as HTMLCanvasElement);

  expect([canvas.width, canvas.height, canvas.style.width]).toEqual([427, 267, "1281px"]);
  expect(stars.length).toBeGreaterThan(100);
  for (const [x, y, width, height] of stars) {
    expect([Number.isInteger(x), Number.isInteger(y), width, height]).toEqual([true, true, 1, 1]);
    expect(x >= 0 && x < 427 && y >= 0 && y < 267).toBe(true);
  }
});
