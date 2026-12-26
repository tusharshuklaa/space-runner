# pixelfx scratch harness (ticket 01)

Proof only — no production code. One unmodified effect, `impacts/hit-flash`
(80×64, 0.5s, 30 fps), played through the real pixelfx frame API.

## Install

```sh
cd .scratch/pixelfx-evaluation/harness
bun add github:patch-gg/pixelfx   # first run ~110s (git fetch); bun.lock pins pixelfx#5294518
# or, from a committed package.json + bun.lock:
bun install
```

## Run — headless proof (runnable here)

```sh
bun test          # __tests__/frame.test.ts via create-player.js: createFx/draw/composite
```

No browser, Playwright, Chromium, or `node:canvas` exists in this environment
(exploration-verified), so there are no screenshots/GIFs. The headless frame
run is the runnable proof; `index.html` is the unplayed-in-browser page code.

## Run — scratch page (needs a browser + static server)

```sh
bunx serve .      # or any static server rooted at this directory
# open the served index.html
```

`index.html` imports `pixelfx` via an import map into `node_modules/`, and
shares `create-player.js` with the smoke test — same `createFx` / `update` /
`draw("back")` / `draw("front")` / `composite` calls, no palette or option
overrides.

## Files

- `create-player.js` — shared `createPlayer(mod, { seed })` frame player.
- `index.html` — canvas-2D page (`ImageData` + `putImageData`, pixelated).
- `__tests__/frame.test.ts` — headless assertions: verified meta, non-transparent
  pixels, frames advance, `done()` after duration.
- `package.json` / `bun.lock` — `github:patch-gg/pixelfx` only; no other deps.

## License

MIT for code + effects; gallery font excluded. Recorded with exact
installed-package citations in
`../evidence/01-harness/LICENSE.md`. No trial here uses `gallery/fonts/`.
