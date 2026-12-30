# pixelfx trial 03 — Boost + score pop, palette-recolored

Scratch only — no production code. Eight candidate effects played through the
real pixelfx API (`createFx` / `draw` / `composite`), palette-recolored to a
trial-only ramp. See `../evidence/03-boost-score/` for verdicts and the
palette decision record.

## Install / test

```sh
cd .scratch/pixelfx-evaluation/trials/03-boost-score
bun add github:patch-gg/pixelfx   # first run ~110s; or:
bun install                        # from committed package.json + bun.lock
bun test                           # headless, 120 Hz steps, full duration
bun run probe.ts                   # coverage / frame-cost table
```

No browser, Playwright, Chromium, or `node:canvas` exists in this environment
(exploration-verified). Tests use headless pixel analysis only; there are no
screenshots or GIFs. `index.html` is unplayed page code for a human browser check.

## Scratch page

```sh
bunx serve .   # open index.html; pick effect, Replay
```

`index.html` steps at `meta.fps` (30 Hz, gallery pattern); `fx.update`
substeps simulations to 120 Hz internally. Headless tests step at 1/120 s.

## Files

- `trial-ramp.js` — `TRIAL_RAMP` (8 steps, starColors-anchored; trial-only).
- `candidates.js` — `CANDIDATES`: id → effect → game moment (+ crit-number options).
- `create-player.js` — `createPlayer(mod)`: origin/seed/palette, back+front, transparent composite.
- `probe.ts` — headless coverage / frame-cost probe (not a test).
- `index.html` — canvas-2D page (all 8 effects, 4× pixelated, crit +10/+5).
- `__tests__/` — meta, full-duration, recolor, act-timing assertions.

Only the `palette` option is recolored; secondary ramps (`sparks`, `metal`,
`fringe`, `split`) and the stock actor for `actor: 2` effects stay as shipped.
