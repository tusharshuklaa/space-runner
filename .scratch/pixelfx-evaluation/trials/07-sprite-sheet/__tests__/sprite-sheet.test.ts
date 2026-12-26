import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import * as hitFlash from "pixelfx/fx/impacts/hit-flash";

const root = join(import.meta.dir, "..");
const sheetDir = join(root, "sheets", "impacts", "hit-flash"); // render.mjs --out <dir> writes <dir>/<id>/<name>.{png,json}

function pngSize(bytes: Uint8Array): [number, number] {
  expect(bytes[0]).toBe(0x89);
  expect(String.fromCharCode(...bytes.slice(1, 4))).toBe("PNG");
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

describe("sprite-sheet export (impacts/hit-flash)", () => {
  test("sheet JSON parses and matches effect meta", () => {
    const json = JSON.parse(readFileSync(join(sheetDir, "hit-flash.json"), "utf8"));
    expect(json.meta.pixelfx.id).toBe("impacts/hit-flash");
    expect(json.meta.pixelfx.frameSize).toEqual(hitFlash.meta.size);
    expect(json.meta.pixelfx.frameSize).toEqual([80, 64]);
    expect(json.meta.pixelfx.fps).toBe(hitFlash.meta.fps);
    expect(json.meta.pixelfx.loop).toBe(hitFlash.meta.loop);
    expect(json.meta.pixelfx.pivot).toEqual(hitFlash.meta.origin);
    // renderFrames: round(duration*fps)+1 for non-looping effects (tools/lib/fxlib.mjs)
    expect(json.meta.pixelfx.frames).toBe(Math.round(hitFlash.meta.duration * hitFlash.meta.fps) + 1);
    expect(json.frames).toHaveLength(json.meta.pixelfx.frames);
    for (const [i, f] of json.frames.entries()) {
      expect(f.frame.w).toBe(80);
      expect(f.frame.h).toBe(64);
      expect(f.frame.x).toBe((i % json.meta.pixelfx.columns) * 80);
      expect(f.frame.y).toBe(Math.floor(i / json.meta.pixelfx.columns) * 64);
      expect(f.duration).toBe(Math.round(1000 / hitFlash.meta.fps));
    }
  });

  test("sheet PNG exists and dimensions match columns x frameSize", () => {
    const png = join(sheetDir, "hit-flash.png");
    expect(existsSync(png)).toBe(true);
    const json = JSON.parse(readFileSync(join(sheetDir, "hit-flash.json"), "utf8"));
    const rows = Math.ceil(json.meta.pixelfx.frames / json.meta.pixelfx.columns);
    expect(pngSize(readFileSync(png))).toEqual([
      json.meta.pixelfx.columns * 80,
      rows * 64,
    ]);
  });
});

describe("demo page uses sheet only, not pixelfx", () => {
  test("index.html references sheet PNG/JSON, draws frames, no pixelfx import", () => {
    const html = readFileSync(join(root, "index.html"), "utf8");
    expect(html).toContain("hit-flash.json");
    expect(html).toContain("hit-flash.png");
    expect(html).toContain("drawImage");
    // `meta.pixelfx` is a field of the sheet JSON, not an import — check imports only.
    expect(html).not.toMatch(/^\s*import\s/m);
    expect(html).not.toContain("pixelfx/fx");
    expect(html).not.toContain('src="node_modules');
    // geometry must come from the JSON, not hard-coded frame size
    expect(html).toContain("frameSize");
  });
});

describe("bundle-size report", () => {
  test("bundle-report.json has all three variants with real build sizes", () => {
    const report = JSON.parse(readFileSync(join(root, "bundle-report.json"), "utf8"));
    expect(report.selected).toEqual([
      "impacts/hit-flash", "spawn/disintegrate", "spawn/poof",
      "scifi/force-field", "scifi/jetpack",
      "ui/coin-collect", "pickups/collect-burst", "ui/crit-number",
      "ui/achievement", "ui/combo-counter", "ui/countdown",
      "transitions/crt-off", "transitions/glitch-wipe", "transitions/diamond-wipe",
    ]);
    expect(report.variants.map((v: any) => v.name)).toEqual([
      "depend-per-effect", "depend-barrel", "vendored",
    ]);
    for (const v of report.variants) {
      expect(v.minifiedBytes).toBeGreaterThan(0);
      expect(v.rawBytes).toBeGreaterThan(v.minifiedBytes);
      expect(v.entry).toBeString();
      expect(v.command).toContain("bun build");
    }
    const byName = Object.fromEntries(report.variants.map((v: any) => [v.name, v]));
    // Barrel imports all 244 effects; must be far larger than per-effect.
    expect(byName["depend-barrel"].minifiedBytes).toBeGreaterThan(3 * byName["depend-per-effect"].minifiedBytes);
    // Vendored = same core + same selected files, so same order of size.
    expect(byName.vendored.minifiedBytes).toBeGreaterThan(0.5 * byName["depend-per-effect"].minifiedBytes);
    expect(byName.vendored.minifiedBytes).toBeLessThan(1.5 * byName["depend-per-effect"].minifiedBytes);
  });
});