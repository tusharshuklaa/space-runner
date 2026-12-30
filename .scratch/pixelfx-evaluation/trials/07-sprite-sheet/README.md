# Trial 07 — sprite-sheet fallback + vendor-vs-depend

Isolated bun project (`pixelfx@0.3.1`, `github:patch-gg/pixelfx#5294518`). No production code.

## Sprite sheet (kept effect: impacts/hit-flash)

```sh
node node_modules/pixelfx/tools/render.mjs impacts/hit-flash --sheet --out sheets
# 16 frames -> sheets/impacts/hit-flash/hit-flash.{png,json} (+ contact.png, deleted)
```

`index.html` draws frames from the sheet PNG/JSON only (`drawImage` with
`frame.x/y/w/h`, geometry from `meta.pixelfx.frameSize`) — no effect code imported.
Serve this directory with any static server to play it. Sheet PNG is 22,092 B,
so it is committed; `bundle-report.json` + `__tests__` verify it headlessly.

## Bundle size (measured, not estimated)

```sh
bun measure.mjs   # bun build --target browser, raw + --minify, three variants
```

Variants: `depend-per-effect` (core + 14 kept effects, per-effect imports),
`depend-barrel` (core + `pixelfx/fx/index.js`, all 244), `vendored`
(generated `vendor/`: all `src/core` + 14 kept effects + the 5 category
`_lib.js` files those effects import). Results: `bundle-report.json`,
summary in `../../evidence/07-sprite-sheet/report.md`.

## Test

```sh
bun install && bun test   # sheet JSON vs meta, PNG geometry, demo page, bundle report
```