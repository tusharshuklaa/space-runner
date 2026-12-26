# Trial 02 — hit + death effects, palette-recolored

Scratch only. No production code. Six candidate effects through the real
pixelfx API (`createFx` / `draw("back")` / `draw("front")` / `composite`),
stepped explicitly at 120 Hz (`1/120`), recolored via the `palette` option.

## Install / run

```sh
cd .scratch/pixelfx-evaluation/trials/02-hit-death
bun install        # bun.lock pins pixelfx#5294518
bun test           # __tests__/hit-death.test.ts — headless proof (no browser)
bun stats.mjs      # per-effect meta / coverage / recolor stats (JSON lines)
```

Canvas-2D page (needs a browser + static server):

```sh
bunx serve .       # open served index.html
```

`index.html` cycles all six effects recolored to `GAME_RAMP`, stepping at
120 Hz with `putImageData` per animation frame.

## Palette — decision needed

Repo defines **no** pixel palette ramp: ADR-0002 mandates one, names no
colors; only `pipeColorPalette` / `starColors` hexes exist in
`src/scripts/constants.ts`. `game-ramp.js` therefore defines a trial-only
8-step dark→bright violet ramp (positional `PAL.*` convention), resampled
by pixelfx `fit()` to each effect's default palette length (6–8). Exact
hexes, resampled palettes, and verdicts: `../../evidence/02-hit-death/`.
Do not treat this ramp as the game's palette until the design spec picks
one. No browser exists in this environment, so "visually checked at game
scale" is headless pixel analysis + meta only — see evidence.

## Files

- `game-ramp.js` — `GAME_RAMP` (trial ramp, above).
- `effects.js` — per-effect imports (never the barrel) + moment mapping.
- `create-player.js` — `createPlayer(mod, { seed, palette })`; no dummy drawn for
  actor effects (stock mask only; game draws Ship between back/front).
- `__tests__/hit-death.test.ts` — meta/act table, full-duration 120 Hz run, palette
  resampling, recolored-vs-default pixel sets, exact-hex appearance.
- `index.html`, `stats.mjs`, `package.json` / `bun.lock`.
