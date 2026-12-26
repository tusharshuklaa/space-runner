# Ticket 02 evidence — hit + death effects, palette-recolored

pixelfx@github:patch-gg/pixelfx#5294518 (0.3.1), bun 1.4.4, headless.
Trial: `../trials/02-hit-death/` (`bun test`, `bun stats.mjs`, `index.html`).

## Deviation — no visual check

No browser / Playwright / Chromium exists in this environment
(exploration-verified). **No screenshots, GIFs, or visual claims.**
"Visually checked at game scale" is therefore replaced by: headless pixel
analysis (alpha coverage, peak coverage, distinct colors, exact-hex
appearance, recolored-vs-default color-set diff), meta (size / origin /
duration / loop / fps / actor / act windup & freeze), and the HTML page
for a human browser check. Repo defines no game scale (full-window
canvas), so readability is judged on frame size, duration, and coverage
only.

## Palette — finding + trial ramp (decision for design spec)

**Finding: no defined pixel palette ramp exists in the repo.** ADR-0002
mandates "one retro palette ramp" but names no colors. Only hexes found:
`pipeColorPalette` (8 neon hexes) and `starColors` (5) in
`src/scripts/constants.ts` — neither is a dark→bright ramp.

Trial-only ramp in `trials/02-hit-death/game-ramp.js` (8 steps,
dark→bright, following the positional convention of every `PAL.*` ramp;
no `PAL` key maps 1:1 hue-wise — this is a new ramp):

| idx | hex |
|---|---|
| 0 | `#0a0618` |
| 1 | `#1d1440` |
| 2 | `#3b2a7a` |
| 3 | `#6b4bd6` |
| 4 | `#8f6df0` |
| 5 | `#b08dff` |
| 6 | `#e3c8ff` |
| 7 | `#ffffff` |

Applied via `createFx(mod, { palette: GAME_RAMP })`; pixelfx
`resolveOptions` resamples it with `fit()` to each effect's default
palette length. Resampled palettes (from `stats.mjs`):

| effect | default len | resampled palette |
|---|---|---|
| impacts/hit-flash | 7 | `#0a0618 #1d1440 #3b2a7a #8f6df0 #b08dff #e3c8ff #ffffff` |
| impacts/blunt-hit | 7 | `#0a0618 #1d1440 #3b2a7a #8f6df0 #b08dff #e3c8ff #ffffff` |
| impacts/heavy-landing | 7 | `#0a0618 #1d1440 #3b2a7a #8f6df0 #b08dff #e3c8ff #ffffff` |
| spawn/disintegrate | 8 | `#0a0618 #1d1440 #3b2a7a #6b4bd6 #8f6df0 #b08dff #e3c8ff #ffffff` |
| spawn/poof | 6 | `#0a0618 #1d1440 #6b4bd6 #8f6df0 #e3c8ff #ffffff` |
| spawn/dissolve-burn | 8 | `#0a0618 #1d1440 #3b2a7a #6b4bd6 #8f6df0 #b08dff #e3c8ff #ffffff` |

## Method

`createPlayer` (trial `create-player.js`): `createFrame` at `meta.size`,
`createFx` at `meta.origin`, `seed: 1`, then per step `fx.update(1/120)`
+ `clearFrame` + `draw(frame, "back")` + `draw(frame, "front")` +
`composite(frame, out, null, 1)`. Steps = `round(duration × 120) + 2`
(+2 for float accumulation; `done()` is `t >= duration`). Actor effects
get the stock-actor mask internally from `createFx`; `draw` alone draws
no dummy — Ship must be drawn between back/front by the game. All meta
and `actTiming()` values asserted in tests against exploration table +
installed source.

## Results (recolored, 120 Hz)

| effect | size / origin | dur | actor | windup / freeze | frames w/ px | peak px | distinct colors (def.) | color-set diff | exact non-white trial hex |
|---|---|---|---|---|---|---|---|---|---|
| impacts/hit-flash | 80×64 / [40,54] | 0.5s | 2 | 0.26s / 0.07s @t=0 | 43/62 (69.4%) | 3101/5120 | 3985 (4320) | 8303 | 903 |
| impacts/blunt-hit | 128×88 / [64,72] | 0.9s | — | — | 108/110 (98.2%) | 5820/11264 | 10272 (9997) | 817 | 0 |
| impacts/heavy-landing | 176×80 / [88,60] | 1.6s | 2 | 0.26s / 0.13s @t=0.005 | 174/194 (89.7%) | 1676/14080 | 2761 (2982) | 5269 | 0 |
| spawn/disintegrate | 176×100 / [48,86] | 3.4s | 2 | 0.2s / — | 356/410 (86.8%) | 8748/17600 | 20985 (27927) | 44848 | 977 |
| spawn/poof | 112×92 / [56,80] | 1.6s | — | — | 173/194 (89.2%) | 5040/10304 | 7850 (4932) | 8758 | 20258 |
| spawn/dissolve-burn | 96×112 / [48,100] | 3.6s | 2 | 0.16s / — | 418/434 (96.3%) | 8076/10752 | 39276 (49770) | 88082 | 144 |

All six: `done()` true after full duration, frames advance, ≥50% of
steps have non-transparent pixels. Tests assert meta/act, completion,
palette resampling, recolored-vs-default pixel-set difference, and
exact-hex appearance for the four effects whose source uses `C[]`
directly.

## Verdicts (headless only — human browser check still required)

| effect | moment | verdict | reason |
|---|---|---|---|
| impacts/hit-flash | Debris hit | **Keep** | Fastest (0.5s), freeze 0.07s, exact trial hex in output; needs Ship mask instead of stock dummy. |
| impacts/blunt-hit | Crash / Debris hit | **Reject** (palette-only) | Palette-only recolor does not hold: 0 exact trial hex, `warm`/`dust`/`clod` defaults dominate (smallest color-set diff). Needs secondary ramp overrides, not tried here. |
| impacts/heavy-landing | Crash (ground) | **Reject** | Landing-specific dust rings/cracks, 1.6s, peak only 1676/14080 px, 0 exact trial hex (palette via `mix` with `stone`); choreography is landing, not hit. |
| spawn/disintegrate | Ship swallowed at Event Horizon | **Keep** | Slow 3.4s swallow fits, 86.8% coverage, exact trial hex present; needs Ship mask instead of stock dummy. |
| spawn/poof | Ship swallowed at Event Horizon | **Keep** | No actor (Ship-free), 1.6s, strongest recolor (20258 exact trial hex); no act timing, instant puff rather than disintegration. |
| spawn/dissolve-burn | Ship swallowed at Event Horizon | **Reject** | Longest (3.6s), burn semantics clash with Black Hole swallow, only 144 exact trial hex hits. |

## Verification

Clean state: `rm -rf trials/02-hit-death/node_modules && bun install &&
bun test` → **29 pass, 0 fail, 118 expect() calls** (see
`verification.log`, includes `stats.mjs` output). No production code
changed (`src/`, root `package.json`/`index.html`/`scripts` untouched).
