# Ticket 03 evidence — Boost + score pop, palette-recolored

Trial: `../../trials/03-boost-score/` (isolated bun project, pixelfx
`0.3.1#5294518`, MIT). No production code changed. Verification transcript:
`verification.log` (clean `rm -rf node_modules` → `bun install` → 18 pass,
`bun run probe.ts`).

## Deviation: no visual check possible

No browser, Playwright, Chromium, or `node:canvas` exists in this environment
(exploration-verified). No screenshots/GIFs are claimed. "Visually checked at
game scale" here means: headless pixel analysis at full duration (120 Hz
steps, `createFx`/`draw`/`composite`), meta vs exploration table, alpha
coverage, and frame cost — plus `trials/03-boost-score/index.html` (4×
pixelated, all 8 effects) for a human browser check. Human check may overturn
any verdict below.

No game pixel scale exists in the repo either (DOM/CSS game; no Ship pixel
size), so readability is judged against native effect size, duration, loop
behaviour and alpha coverage — not a Ship-size ratio. `probe.ts` numbers:

| effect | size | dur / loop | actor / kind | first ink | peak / mean ink | ms/frame @120 Hz |
|---|---|---|---|---|---|---|
| scifi/force-field | 184×104 | 2.4s / yes | 2 / draw | frame 0 | 50.6% / 39.7% | 0.85 |
| scifi/jetpack | 96×116 | 2.0s / yes | — / draw | frame 0 | 37.9% / 36.6% | 0.69 |
| scifi/emp-blast | 152×116 | 3.2s / no | — / create | frame 0 | 78.4% / 18.9% | 0.27 |
| scifi/glitch | 88×64 | 2.4s / yes | 2 / draw | frame 0 | 32.8% / 15.1% | 0.06 |
| scifi/hologram | 112×104 | 4.0s / yes | — / draw | frame 0 | 35.4% / 35.0% | 0.20 |
| ui/coin-collect | 176×116 | 2.45s / no | — / create | frame 0 | 32.7% / 13.0% | 0.21 |
| pickups/collect-burst | 112×108 | 1.35s / no | — / create | frame 0 | 28.2% / 8.5% | 0.07 |
| ui/crit-number | 152×120 | 1.5s / no | — / create | frame 0 | 68.4% / 29.2% | 1.09 |

All < 1.2 ms/frame CPU (sim + draw + composite only; `putImageData`/GPU not
measured). One-shots `done()` after duration; loopers stay undone past one
duration (tests assert both). Meta (size/origin/duration/loop/fps/actor)
asserted against independent literals from the exploration table in
`__tests__/effects.test.ts`.

## Palette — finding and trial ramp

**Finding:** ADR-0002 mandates "one retro palette ramp" but names no colors,
and the repo defines no pixel ramp (exploration-verified). Only hexes are
`pipeColorPalette` (9 neon hues) and `starColors` (5: `#A751CC #DE9AF9
#F9E0F9 #B5ECFB #5F86F7`). Nothing was silently invented as production
palette: the ramp below is **trial-only, a decision for the design spec**.

Trial ramp (`trials/03-boost-score/trial-ramp.js`, 8 steps, dark→bright):

| idx | hex | source |
|---|---|---|
| 0 | `#14031f` | interpolated |
| 1 | `#2e0a4d` | interpolated |
| 2 | `#4d1580` | interpolated |
| 3 | `#7025b8` | interpolated |
| 4 | `#a751cc` | `starColors[0]` |
| 5 | `#c65ce0` | interpolated |
| 6 | `#de9af9` | `starColors[1]` |
| 7 | `#f9e0f9` | `starColors[2]` |

Nearest stock `PAL` family is `arcane` (violet); trial ramp is not a copy of
any `PAL` ramp (test asserts). PAL mapping: `palette` option only.
`resolveOptions` resamples a ramp of different length to the effect default
via `fit()` (ends preserved). All 8 candidates default to 8 steps except
`scifi/glitch` (7): `fit` samples trial indices `0,1,2,4,5,6,7` (test
asserts). Secondary ramps are **not** recolored: `force-field` `sparks`
(orange), `jetpack`/`hologram` `metal` (grey), `emp-blast` `fringe`
`#ff5ad8`, `hologram` `split` `#ff4fd8`. `actor: 2` effects draw the stock
dummy, not the Ship. Tests assert recolored vs default sampled opaque-RGB
sets differ for every effect, plus the resampled `options.palette`.

Score note: current production code awards Beam clear +10
(`src/scripts/obstacles.ts:56`); Debris +5 is the target mapping from the
spec/task, not current code. `ui/crit-number` is wired for both: default
`text: "+10", label: "BEAM"`, variant `"+5" / "DEBRIS"` (both glyphs exist in
the pixel fonts; tests assert). `ui/coin-collect` has no score text — its HUD
counter uses `count` (default 10) / `from` (12), so its +10 mapping is
approximate.

## Verdicts (trial, headless evidence only)

| effect | moment | verdict | one-line reason |
|---|---|---|---|
| scifi/force-field | Ship shield-ish (dome) | **keep** | Looping hex dome, 50.6% peak, act hits at 0.42s/1.5s — caveat: stock dummy actor, orange sparks. |
| scifi/jetpack | Boost feedback | **keep** | Looping thrust, ink from frame 0, origin leaves flame room below — caveat: violet flame, grey `metal` stock. |
| scifi/emp-blast | Ship shield-ish (pulse) | **reject** | 3.2s one-shot swell ending in dead pixels reads as discharge, too slow for a shield moment. |
| scifi/glitch | Ship shield-ish (flicker) | **reject** | Intermittent bursts (15.1% mean), corrupts a stock dummy — reads as corruption, not shield. |
| scifi/hologram | Boost feedback | **reject** | 4s floor-projector loop (origin bottom) — a display pedestal, not Boost lift. |
| ui/coin-collect | Score pop (+10 Beam) | **keep** | Coin fountain + HUD counter, `count: 10` matches Beam +10 — caveat: 2.45s, no score text. |
| pickups/collect-burst | Score pop (+5 Debris) | **keep** | Fastest score pop (1.35s), flash + ring + twinkles, ink from frame 0. |
| ui/crit-number | Score pop (+10 / +5) | **keep** | Only effect with exact score text (+10/+5 verified), 68.4% peak starburst. |
