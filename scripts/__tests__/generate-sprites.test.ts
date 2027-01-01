import { describe, expect, test } from "bun:test";
import { readdirSync } from "node:fs";
import { inflateSync } from "node:zlib";

const images = new URL("../../dist/assets/images/", import.meta.url);
const css = await Bun.file(new URL("../../dist/styles/essential.css", import.meta.url)).text();
const ramp = [...css.matchAll(/--c-[a-z]+:\s*(#[0-9a-f]{6})/g)].map((match) => match[1]);

// Logical width, height and frame count, from the asset contract.
const sheets: Record<string, [number, number, number]> = {
  "app-icon-192.png": [192, 192, 1],
  "app-icon-512.png": [512, 512, 1],
  "beam-tile.png": [8, 8, 1],
  "black-hole-vortex.png": [64, 32, 6],
  "close.png": [16, 16, 1],
  "debris-disintegrate.png": [32, 32, 6],
  "debris-drifter.png": [16, 16, 4],
  "debris-heavy.png": [16, 16, 4],
  "debris.png": [16, 16, 4],
  "event-horizon-rim.png": [8, 2, 1],
  "favicon.png": [128, 128, 1],
  "gap-cap.png": [8, 4, 1],
  "mute.png": [16, 16, 1],
  "settings.png": [16, 16, 1],
  "ship.png": [16, 16, 3],
  "sky-events.png": [32, 32, 5],
  "sound-on.png": [16, 16, 1],
  "thruster-puff.png": [16, 16, 3],
};

const readPng = async (name: string) => {
  const png = Buffer.from(await Bun.file(new URL(name, images)).arrayBuffer());
  const chunks: Record<string, Buffer> = {};
  for (let at = 8; at < png.length; at += png.readUInt32BE(at) + 12) {
    chunks[png.toString("latin1", at + 4, at + 8)] = png.subarray(
      at + 8,
      at + 8 + png.readUInt32BE(at),
    );
  }
  const { IHDR, PLTE, tRNS, IDAT } = chunks;
  const width = IHDR.readUInt32BE(0);
  const pixels = [...inflateSync(IDAT)].filter((_, i) => i % (width + 1) !== 0);
  const colours = [...new Set(pixels)].map((i) =>
    tRNS?.[i] === 0 ? "transparent" : `#${PLTE.toString("hex", i * 3, i * 3 + 3)}`,
  );
  return { width, height: IHDR.readUInt32BE(4), colours };
};

describe("sprite sheets", () => {
  test("are the only images, each logical size x frames, in ramp colours or transparent", async () => {
    expect(ramp).toHaveLength(8);
    expect(readdirSync(images).sort()).toEqual(Object.keys(sheets));

    for (const [name, [width, height, frames]] of Object.entries(sheets)) {
      const png = await readPng(name);
      expect([name, png.width, png.height]).toEqual([name, width * frames, height]);
      expect([...ramp, "transparent"]).toEqual(expect.arrayContaining(png.colours));
    }
  });
});
