# Ticket 04 evidence — UI, transitions, ambience

Scratch trial: `../trials/04-ui-transitions/` (`pixelfx@0.3.1`,
`github:patch-gg/pixelfx#5294518`, MIT; no `gallery/fonts/` used).
No production code changed (`src/`, root `package.json`/`index.html`,
`scripts/` untouched; `git status` before commit showed only this
ticket file, the new `trials/04-ui-transitions/`, and this evidence).

## Deviation — no browser, no screenshots

No browser, Playwright, Chromium, or `node:canvas` exists in this
environment (exploration-verified). There are **no screenshots or GIFs
and no visual claims**. "Visually checked at game scale" here means
headless pixel analysis plus meta: native size vs the 320×180 game
scale, duration, opaque coverage (peak/mid/final), distinct sampled
colors, and exact trial-ramp hits — plus `index.html` for a human
browser check. Text legibility of the built-in pixel font
(achievement / combo / countdown) is **not** visually verified.

## Palette finding — no ramp defined in repo

ADR-0002 mandates "one retro palette ramp" but names no colors.
Existing hexes only: `src/scripts/constants.ts` `pipeColorPalette`
(8 neon) and `starColors` (5). So a trial ramp was needed for this
evaluation; it is a **decision for the design spec, not a production
palette**.

Trial ramp (`trial-ramp.js`, 8 steps, luminance non-decreasing):

| # | hex | provenance |
|---|---|---|
| 1 | `#120a24` | trial-only, void extension |
| 2 | `#2a1548` | trial-only, void extension |
| 3 | `#a751cc` | `starColors` verbatim |
| 4 | `#5f86f7` | `starColors` verbatim |
| 5 | `#1cc8f5` | `pipeColorPalette` verbatim |
| 6 | `#de9af9` | `starColors` verbatim |
| 7 | `#b5ecfb` | `starColors` verbatim |
| 8 | `#ffffff` | white endpoint, as in every stock palette |

## PAL / recolor mapping

Only the primary `palette` option is recolored. `resolveOptions`
resamples a ramp of different length to the effect's default length
(`fit`, ends preserved). Secondary ramps stay stock:
achievement `ribbon` (5), countdown `go` (8), fireflies `grass` (6),
glitch-wipe `split` (`#ff2d6f`).

| effect | stock `palette` source | stock len | fitted trial palette |
|---|---|---|---|
| ui/achievement | literal gold | 8 | full 8-step ramp |
| ui/combo-counter | literal magenta | 8 | full 8-step ramp |
| ui/countdown | literal blue | 8 | full 8-step ramp |
| transitions/crt-off | literal blue | 8 | full 8-step ramp |
| transitions/glitch-wipe | `PAL.cyber` | 8 | full 8-step ramp |
| transitions/diamond-wipe | `PAL.arcane` | 8 | full 8-step ramp |
| weather/fireflies | literal green | 6 | `#120a24 #2a1548 #5f86f7 #1cc8f5 #b5ecfb #ffffff` |
| weather/clouds | literal blue-grey | 8 | full 8-step ramp |

Tests assert, per effect: fitted length == stock length, fitted !=
stock, sampled color sets differ both ways vs a stock-palette run,
and >=1 sampled pixel has exact trial-ramp RGB (all 8 pass).

## Meta (verified against installed source, asserted in tests)

| id | size | origin | dur | loop | fps | kind |
|---|---|---|---|---|---|---|
| ui/achievement | 220×72 | [110,36] | 2.4s | no | 30 | create |
| ui/combo-counter | 208×100 | [104,50] | 1.45s | no | 30 | create |
| ui/countdown | 152×136 | [76,68] | 3.1s | no | 30 | create |
| transitions/crt-off | 320×180 | [0,0] | 2.0s | no | 30 | draw |
| transitions/glitch-wipe | 320×180 | [0,0] | 1.8s | no | 30 | draw |
| transitions/diamond-wipe | 320×180 | [0,0] | 2.0s | no | 30 | draw |
| weather/fireflies | 320×180 | [160,170] | 12s | yes | 30 | draw |
| weather/clouds | 320×180 | [160,180] | 12s | yes | 30 | draw |

None has `actor` (asserted) — no stock-dummy problem for these 8.

## Method + headless results

Real pixelfx API: `createFx` at `meta.origin`, `seed: 1`, step
`1/120` (`ceil(duration*120)+2` steps in tests), `clearFrame`,
`draw("back")`, `draw("front")`, `composite(..., null, 1)`.
One-shots assert `done()` after duration; loops assert not-done and
still drawing. Stats below: one run each, exactly `ceil(duration*120)`
steps (float accumulation leaves `t` just under `duration`, hence
`done: false` there — the tests' +2 steps cover this).

| id | peak opaque | mid | final | ms / 120 Hz step |
|---|---|---|---|---|
| ui/achievement | 39.0% | 28.1% | 0% | 0.37 |
| ui/combo-counter | 60.9% | 42.4% | 0% | 1.37 |
| ui/countdown | 64.6% | 19.9% | 0% | 0.76 |
| transitions/crt-off | 100% | 100% | 0% | 0.79 |
| transitions/glitch-wipe | 100% | 100% | 0% | 0.34 |
| transitions/diamond-wipe | 100% | 100% | 0% | 1.47 |
| weather/fireflies | 100% | 100% | 100% | 0.70 |
| weather/clouds | 47.8% | 47.7% | 40.7% | 1.30 |

All well under a 16.7 ms (60 Hz) frame budget; CPU sim+draw+composite
only, no `putImageData`/GPU cost. Transitions end empty (0% final),
as `transitions/_lib.js` documents.

Clean-state verification (`rm -rf node_modules && bun install &&
bun test`): **25 pass, 0 fail, 181 expects, 15.64 s** —
see `verification.log`.

## Mapping + verdicts

| effect | game moment | verdict | one-line reason |
|---|---|---|---|
| ui/achievement | Leaderboard reveal (Personal Best toast) | **keep** | 220×72 fits 320×180, toast in/out in 2.4s, 39% peak cover |
| ui/combo-counter | game-over overlay (score callout) | **keep** | 1.45s slam, `count`/`label` options, 61% peak then clears |
| ui/countdown | overlay-screen transition (Run start) | **keep** | 3.1s 3-2-1-GO ring drain fits a start gate, 65% peak |
| transitions/crt-off | overlay/screen transition | **keep** | full-screen 320×180/[0,0], covers then restores in 2.0s |
| transitions/glitch-wipe | overlay/screen transition | **keep** | full-screen, fastest transition (1.8s, 0.34 ms/step) |
| transitions/diamond-wipe | overlay/screen transition | **keep** | full-screen, covers then uncovers in 2.0s |
| weather/fireflies | starfield/Corridor ambience | **reject** | 100% opaque every frame — meadow grass fills the frame, not space |
| weather/clouds | starfield/Corridor ambience | **reject** | ~48% opaque cover continuously — would occlude Beam/Gap in-frame |

Rejected ambience may be revisited as a background layer behind the
Corridor, not as an in-frame overlay. Kept UI verdicts are conditional
on a human browser check of text legibility at 320×180.
