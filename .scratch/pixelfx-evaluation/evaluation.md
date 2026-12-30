# pixelfx evaluation

Synthesis of tickets 01–07. Pinned versions: `pixelfx@0.3.1`
(`github:patch-gg/pixelfx#5294518`), `three@0.188.0`, bun 1.4.4.
Frame cost measured on Apple M6, 12 cores, Darwin 27.2.0 (ticket 06).
No production code was changed by any trial; all work was scratch under
`trials/` plus evidence reports.

## Decision: conditional go

**Conditional go: adopt pixelfx for the 14 kept effects in the Shortlist
below, with browser proof still owed before shipping.**

Evidence for go:

- All 14 kept effects run within budget on desktop CPU in both modes
  (ticket 06): canvas-2D 0.054–1.206 ms per 1/120 step against an
  8.333 ms substep budget; three.js 0.063–1.383 ms per 1/30 tick
  against a 16.667 ms 60 fps budget. Every effect is
  `within-budget` in both modes.
- Three.js compositing works headlessly with caveats (ticket 05):
  a real `THREE.CanvasTexture` on a `THREE.Sprite` constructs without
  WebGL and steps, uploads via `needsUpdate`, and restarts correctly.
- Palette recolor works headlessly (tickets 02–04): the `palette`
  option changes the rendered pixel set for every candidate.
  `resolveOptions` samples a caller's ramp to the effect default's
  *length* (ends preserved); values stay the caller's.
- Bundle cost is small if per-effect imports are used (ticket 07):
  104,974 B minified for all 14 kept effects.
- License is clear (ticket 01): MIT for code and effects.

Qualification — read this before quoting the go:

- **All trials were headless.** No browser, Chromium, Playwright,
  `node:canvas`, WebGL, or mobile device existed in this environment.
  There are no screenshots or GIFs. No visual proof, no WebGL render
  proof, and no real mobile proof happened.
- The design spec and the 3D spec still owe browser proof:
  1. Visual check at game scale — readability, pixelated look,
     UI text legibility, and whether recolored effects read as
     intended (the trial HTML pages are unplayed code).
  2. Real WebGL render of the `CanvasTexture`/`Sprite` path at
     60/120 Hz, including GPU upload cost and frame sync.
  3. Real mobile throttling (see Risks).
  4. Actor-mask / Ship integration for the `actor: 2` effects.
  5. A single chosen game palette and secondary-ramp decisions.
- If browser proof of three.js compositing fails, use the fallback
  in [Fallback if three.js compositing fails](#fallback-if-threejs-compositing-fails),
  not a silent no-go for pixelfx itself.
- The 8 effects in [Rejected effects](#rejected-effects) are a
  no-go for their moments as trialled. The `pixelfx/fx/index.js`
  barrel import is a no-go for bundling.

## Shortlist

14 kept effects: 3 from ticket 02 (hit + death) + 5 from ticket 03
(Boost + score) + 6 from ticket 04 (UI, transitions, ambience).
Tickets 06 and 07 use this same 14-effect list; no trial disagreed
on the kept set. Ticket 05 added no new effect (it re-trialled
`impacts/hit-flash` only).

Frame-cost method (ticket 06, one method for all 14): desktop CPU
only, headless bun, median of 5 reps. Canvas-2D: per 1/120 step
(`update` + `clearFrame` + `draw(back)` + `draw(front)` +
`composite`), stock palette. Three.js: per whole 1/30 tick via the
ticket-05 `fx-sprite` step logic (`putImageData` stub,
`texture.needsUpdate` on a real `THREE.CanvasTexture`) — CPU side
only, no WebGL upload measured. Mobile: **not-measured (proxy …)**
in every row — the proxy is desktop median × 4 (Chrome DevTools 4×
CPU preset), never a measurement.

Integration shapes:

- **Sprite (live)** — `createFrame` → `createFx` →
  `draw(frame, "back")` → Ship, if `actor: 2` → `draw(frame, "front")`
  → `composite(..., null, 1)` → `putImageData` → `THREE.CanvasTexture`
  on a `THREE.Sprite`, `NearestFilter`, no mipmaps, stepping only in
  whole `1/meta.fps` ticks. The same back/front + `composite` sequence
  is the canvas-2D shape before the 3D rewrite.
- **Full-frame Sprite (live)** — same, but the effect is 320×180
  with origin `[0, 0]` (transitions): a full-screen overlay, not an
  origin-centred sprite.
- `actor: 2` effects use the stock actor's mask inside `createFx`;
  `draw` alone draws no dummy. The game must draw the Ship between
  `draw("back")` and `draw("front")` and must not use the stock dummy
  or `createAct` (which bakes a dummy + straw target).

| Effect | Game moment | Integration shape | Size / duration | Desktop frame cost — canvas-2D (ms / 1/120 step) | Desktop frame cost — three.js (ms / 1/30 tick) | Mobile |
|---|---|---|---|---|---|---|
| `impacts/hit-flash` | Debris hit | Sprite (live), `actor: 2` — Ship mask between back/front | 80×64 / 0.5s | 0.054 | 0.096 | not-measured (proxy 0.214 ms) |
| `spawn/disintegrate` | Ship swallowed at Event Horizon | Sprite (live), `actor: 2` — Ship mask between back/front | 176×100 / 3.4s | 0.094 | 0.146 | not-measured (proxy 0.377 ms) |
| `spawn/poof` | Ship swallowed at Event Horizon | Sprite (live), no actor — Ship-free | 112×92 / 1.6s | 0.137 | 0.143 | not-measured (proxy 0.547 ms) |
| `scifi/force-field` | Ship shield-ish (dome) | Sprite (live, loop), `actor: 2` — Ship mask between back/front | 184×104 / 2.4s | 0.429 | 0.566 | not-measured (proxy 1.715 ms) |
| `scifi/jetpack` | Boost feedback | Sprite (live, loop), no actor | 96×116 / 2.0s | 0.563 | 0.595 | not-measured (proxy 2.251 ms) |
| `ui/coin-collect` | Score pop (+10 Beam) | Sprite (live) | 176×116 / 2.45s | 0.171 | 0.187 | not-measured (proxy 0.683 ms) |
| `pickups/collect-burst` | Score pop (+5 Debris) | Sprite (live) | 112×108 / 1.35s | 0.057 | 0.063 | not-measured (proxy 0.228 ms) |
| `ui/crit-number` | Score pop (+10 / +5) | Sprite (live), UI overlay | 152×120 / 1.5s | 0.988 | 0.991 | not-measured (proxy 3.954 ms) |
| `ui/achievement` | Leaderboard reveal | Sprite (live), UI overlay | 220×72 / 2.4s | 0.295 | 0.293 | not-measured (proxy 1.179 ms) |
| `ui/combo-counter` | Game-over overlay | Sprite (live), UI overlay | 208×100 / 1.45s | 1.206 | 1.256 | not-measured (proxy 4.824 ms) |
| `ui/countdown` | Run start | Sprite (live), UI overlay | 152×136 / 3.1s | 0.640 | 0.707 | not-measured (proxy 2.558 ms) |
| `transitions/crt-off` | Overlay/screen transition | Full-frame Sprite (live), 320×180 / `[0, 0]` | 320×180 / 2.0s | 0.283 | 0.275 | not-measured (proxy 1.132 ms) |
| `transitions/glitch-wipe` | Overlay/screen transition | Full-frame Sprite (live), 320×180 / `[0, 0]` | 320×180 / 1.8s | 0.234 | 0.239 | not-measured (proxy 0.936 ms) |
| `transitions/diamond-wipe` | Overlay/screen transition | Full-frame Sprite (live), 320×180 / `[0, 0]` | 320×180 / 2.0s | 1.163 | 1.383 | not-measured (proxy 4.651 ms) |

Caveats on the three.js column: ticket 05 proved the `fx-sprite`
shape headlessly for `impacts/hit-flash` only. The other 13 effects
were CPU-tested through the same step logic in ticket 06, but no
effect — including `hit-flash` — was rendered in a browser. The
full-frame transitions shape was not browser-proven at all.

Score mapping: production code awards Beam clear +10
(`src/scripts/obstacles.ts`); Debris +5 is the target mapping from
the spec, not current code. `ui/crit-number` carries exact score
text (`text: "+10", label: "BEAM"` and a `"+5" / "DEBRIS"` variant,
both glyphs verified). `ui/coin-collect` has no score text — its
`count` option (default 10) matches Beam +10 only approximately.

## Vendor vs depend

Recommendation: **depend, per-effect only.** Depend on
`github:patch-gg/pixelfx`, import `pixelfx/fx/<id>` per effect,
never `pixelfx/fx/index.js`.

Measured with `bun build --target browser` for the 14 kept effects
(ticket 07, `trials/07-sprite-sheet/bundle-report.json`):

| Variant | Raw B | Minified B | Modules |
|---|---|---|---|
| depend, per-effect imports | 173,495 | 104,974 | 35 |
| depend, barrel (`pixelfx/fx/index.js` — all 244 effects) | 1,909,564 | 1,149,960 | 282 |
| vendored (`src/core` + 14 effects + needed `_lib.js`) | 173,036 | 104,974 | 35 |

- Vendoring saves 0 B minified: the depend-per-effect and vendored
  minified outputs are byte-identical (the 459 B raw difference is
  only source-path comments). Vendoring adds a 282,016 B source copy
  (34 files: `src/core` 15 files = 127,412 B; 14 effects = 107,330 B;
  5 category `_lib.js` files = 47,274 B) plus LICENSE/NOTICE
  attribution upkeep.
- The barrel is the only bad shape: 1,149,960 B minified is about
  11× the per-effect total, because the barrel imports all 244
  effects.
- Every effect imports the `src/core/index.js` barrel either way, so
  vendoring the whole `src/core` does not remove any tree-shaking
  question; if a future bundler fails to tree-shake named
  re-exports, both shapes suffer equally.
- Re-measure with the production bundler before shipping if it is
  not `bun build`.

Ticket 07's measured numbers for the final 14 are authoritative; any
pre-trial exploration estimate counted all 22 candidates before any
verdicts and is not comparable.

Sprite sheets (fallback, see below) carry no runtime JS:
`impacts/hit-flash` sheet is `hit-flash.png` 22,092 B +
`hit-flash.json` 6,840 B.

## Palette recolor

Finding: **no defined pixel palette ramp exists in the repo.**
ADR-0002 mandates "one retro palette ramp" but names no colors.
The only existing hexes are in `src/scripts/constants.ts`:
`pipeColorPalette` (9 neon hexes — tickets 02/04 and the exploration
notes said 8; the file itself has 9) and `starColors` (5 hexes).
Neither is a dark→bright ramp. The design-spec palette decision is
therefore still open.

Mechanism (verified headlessly): pass a ramp via the `palette`
option; `resolveOptions` resamples a ramp of any length to each
effect's default palette length (6–8 steps) via `fit()`, ends
preserved. Every trial recolored only the primary `palette` —
secondary ramps stayed stock in all three trials (see below).
Ticket 06 used the stock palette for frame cost: one method for all
effects. Resampling only normalizes ramp length, not values, so trial
ramps would not be interchangeable.

The three trials did **not** use the same ramp. Each is trial-only
and none is a production palette:

| Trial | Ramp | Hexes (dark → bright) | Provenance |
|---|---|---|---|
| 02, hit + death | `GAME_RAMP` (`trials/02-hit-death/game-ramp.js`) | `#0a0618`, `#1d1440`, `#3b2a7a`, `#6b4bd6`, `#8f6df0`, `#b08dff`, `#e3c8ff`, `#ffffff` | Invented violet ramp following the `PAL.*` positional convention; no `PAL` key maps 1:1 hue-wise. |
| 03, Boost + score | `TRIAL_RAMP` (`trials/03-boost-score/trial-ramp.js`) | `#14031f`, `#2e0a4d`, `#4d1580`, `#7025b8`, `#a751cc`, `#c65ce0`, `#de9af9`, `#f9e0f9` | Steps 4, 6, 7 anchored on `starColors` (`#a751cc`, `#de9af9`, `#f9e0f9`); others interpolated. Nearest stock family `arcane`, but not a copy. |
| 04, UI / transitions / ambience | `TRIAL_RAMP` (`trials/04-ui-transitions/trial-ramp.js`) | `#120a24`, `#2a1548`, `#a751cc`, `#5f86f7`, `#1cc8f5`, `#de9af9`, `#b5ecfb`, `#ffffff` | 5 hexes verbatim from `starColors` / `pipeColorPalette`; darkest two extend toward void; luminance non-decreasing. |

Headless recolor evidence (pixel-set diffs vs the default palette,
exact trial-hex hits where an effect uses the ramp directly):
ticket 02 — hit-flash 903 exact non-white trial hex hits,
disintegrate 977, poof 20,258, but blunt-hit and heavy-landing 0;
ticket 03 — recolored vs default sampled color sets differ for all
8 candidates; ticket 04 — all 8 effects differ both ways and have
at least one exact trial-ramp pixel. Re-running this evidence
against the design spec's chosen ramp is owed; the trial ramps
must not be treated as the game's palette.

Secondary ramps (unrecolored, open for the design spec): ticket 02 —
`blunt-hit`'s `warm` / `dust` / `clod` defaults (why its recolor did
not hold); ticket 03 — `force-field` `sparks` (orange), `jetpack` /
`hologram` `metal` (grey), `emp-blast` `fringe` `#ff5ad8`,
`hologram` `split` `#ff4fd8`; ticket 04 — `achievement` `ribbon`,
`countdown` `go`, `fireflies` `grass`, `glitch-wipe` `split`
`#ff2d6f`.

## Acting timing

From ticket 06 only (hit/death moments plus the kept effect with
`act` data; rejected effects were not measured here). Meta
`windup` / `recovery` / hits via `actTiming`, plus one 1/120 frame
run: first non-transparent step, last inked step, first fully
transparent step after ink, `done()` step. One-shots ran duration
+ 1.0 s overshoot; loopers ran exactly one period, so they have no
`done` / terminal transparency. Times not in meta or measured are
not guessed.

| Effect | Game moment | Loop | Wind-up (meta) | Recovery (meta) | Act hits | First ink | Last ink | First transparent after ink | `done()` |
|---|---|---|---|---|---|---|---|---|---|
| `impacts/hit-flash` | Debris hit | no | 0.260s | 0.360s | t=0s freeze=0.07s (8 frames @120Hz) shake=0.14s amp=2 push=1.2 | step 0 (0.000s) | step 42 (0.350s) | step 43 (0.358s) | step 59 (0.492s) |
| `spawn/disintegrate` | Ship swallowed at Event Horizon | no | 0.200s | 0.000s | — (no act hits) | step 0 (0.000s) | step 355 (2.958s) | step 356 (2.967s) | step 408 (3.400s) |
| `spawn/poof` | Ship swallowed at Event Horizon | no | —s | —s | — (no act hits) | step 0 (0.000s) | step 172 (1.433s) | step 173 (1.442s) | step 192 (1.600s) |
| `scifi/force-field` | Ship shield-ish (dome) | yes | 0.000s | 0.000s | t=0.42s freeze=0.07s (8 frames @120Hz) shake=0.16s amp=2 push=1.2; t=1.5s freeze=0.03s (4 frames @120Hz) shake=0.08s amp=1 push=1.2 | step 0 (0.000s) | step 287 (2.392s) | — | — (loop) |

For the design spec: hit feedback is the freeze, not the flash —
`hit-flash` freezes 0.07s at t=0 inside a 0.26s wind-up and a
0.36s recovery, and its ink is gone by 0.358s even though
`done()` is not until 0.492s. `poof` has no act timing at all
(instant puff). `disintegrate` is a slow 3.4s swallow with a
0.20s wind-up and no freeze hits. `force-field` is a looper whose
two act hits (0.42s, 1.5s) are the only shield feedback points in
one 2.4s period.

## Fallback if three.js compositing fails

Ticket 05 verdict: **works with caveats** (headless only). Proven
with real `three@0.188.0` + pixelfx, no WebGL: `CanvasTexture` +
`Sprite`/`SpriteMaterial`/`Scene` construct; `magFilter` /
`minFilter = NearestFilter`, `generateMipmaps = false`;
`advance(1/30)` does exactly one effect step, one `putImageData`,
and bumps the texture version via `needsUpdate = true` (in r188
`needsUpdate` is a setter — check `texture.version` to observe
uploads); sub-tick deltas accumulate, `advance(0.1)` catches up in
exactly 3 whole ticks, `done()` after 0.5s and `restart()` replays.
Not proven: any actual WebGL upload or render, browser play,
GPU upload cost, frame sync at 60/120 Hz, real canvas
rasterization (tests used a stub recorder), actor (`meta.actor: 2`)
or looping effects. Caveats for the 3D spec: set nearest filtering
explicitly (three.js defaults are linear + mipmaps, and most effect
sizes are non-power-of-two), keep the 0.1s accumulator cap or a
hitch will queue many uploads in one frame, and pixelfx ships no
three.js example — this path is derived, not upstream-tested.

Fallback decision (ticket 07): **sprite-sheet overlays first,
hand-rolled second.** If real-browser three.js compositing fails,
fall back to sprite sheets generated with
`tools/render.mjs --sheet` — proven headlessly: `impacts/hit-flash`
produces 16 frames (30 fps, `duration` 33 ms) in a 320×256
PNG (4 columns × 80×64) plus JSON with `frameSize` [80, 64] and
`pivot` [40, 54] = `meta.origin`, at 22,092 B + 6,840 B with zero
runtime JS. Regenerate with `--no-actor` and `--opts` palette as
needed — the committed sheet was made with the default palette,
seed, and default actor drawing. Hand-rolled effects are the
second fallback only, if sheet timing or palette cannot meet a
moment; sheets preserve already-verified choreography, so
hand-rolling 14 effects is not the first resort.

## License

Ticket 01, checked against the installed package
(`pixelfx@0.3.1`, `github:patch-gg/pixelfx#5294518`):

- Code and effects: **MIT**. Copyright (c) 2026 Patch and Hugo
  Duprez. The copyright notice must be included in all copies /
  substantial portions.
- `NOTICE.md` attributions: `src/core/sim.js` and effects crediting
  it adapt Sprite Fusion (Hugo Duprez, MIT); `src/core/act.js`
  adapts Hollow Crown (rehan-remade, MIT). Keep LICENSE + NOTICE
  attributions in any vendor copy (not recommended, see above).
- Excluded: the Patch Pixel font in `gallery/fonts`
  (`PatchPixel-Regular.woff2`) is **not** covered by the MIT
  license — © 2026 Patch, all rights reserved. Do not ship it.
  No trial used `gallery/` or any font.

## Risks / open checks

- Browser visual check at game scale — every trial was headless
  pixel analysis plus meta; no screenshots, GIFs, or readability
  claims. UI text legibility (`achievement`, `combo-counter`,
  `countdown`) is unproven.
- Real mobile throttling — mobile was not measured; every proxy
  above is desktop median × 4, never a measurement. GPU and
  `putImageData` costs were also excluded everywhere.
- WebGL render — `CanvasTexture` upload, `needsUpdate` pacing at
  60/120 Hz, pixelated look on screen, and the full-frame
  transitions shape are all unproven; only `hit-flash` went through
  the ticket-05 shape, headlessly.
- Actor-mask / Ship integration — `hit-flash`, `disintegrate`, and
  `force-field` are `actor: 2`; the stock dummy must be replaced
  with the Ship drawn between back/front, and looping/actor
  compositing was never tested.
- Secondary ramps — only the primary `palette` was recolored;
  stock secondary ramps (see Palette recolor) may clash with the
  chosen game palette.
- Palette decision — three different trial-only ramps exist; the
  design spec must pick one game ramp and re-verify recolor
  evidence against it.
- Production bundler — bundle numbers are `bun build` only;
  re-measure before shipping if another bundler is used.
- Score semantics — Debris +5 is a target mapping, not current
  production code; `ui/coin-collect` has no score text.
- Install cost — first `bun add github:patch-gg/pixelfx` took
  about 110 s (git fetch); cache `bun.lock` in CI.
- Duplicated trial helpers — each trial carries its own `create-player.js` /
  `*-ramp.js` copy instead of a shared `harness/` player; duplication
  is intentional scratch isolation, not a shared module.

## Rejected effects

22 candidates were trialled (6 + 8 + 8); 14 kept, 8 rejected.
Rejected effects were not frame-cost measured in ticket 06 and
are not in the bundle measurement in ticket 07.

| Effect | Game moment | Trial | Verdict | Reason (headless evidence only) |
|---|---|---|---|---|
| `impacts/blunt-hit` | Crash / Debris hit | 02 | Reject (palette-only) | Palette-only recolor did not hold: 0 exact trial hex hits, smallest color-set diff (817); `warm`/`dust`/`clod` defaults dominate. Needs secondary-ramp overrides, not tried. |
| `impacts/heavy-landing` | Crash (ground) | 02 | Reject | Landing-specific dust rings/cracks, 1.6s, peak only 1676/14080 px, 0 exact trial hex (palette via `mix` with `stone`); choreography is landing, not hit. |
| `spawn/dissolve-burn` | Ship swallowed at Event Horizon | 02 | Reject | Longest candidate (3.6s), burn semantics clash with Black Hole swallow, only 144 exact trial hex hits. |
| `scifi/emp-blast` | Ship shield-ish (pulse) | 03 | Reject | 3.2s one-shot swell ending in dead pixels reads as discharge, too slow for a shield moment. |
| `scifi/glitch` | Ship shield-ish (flicker) | 03 | Reject | Intermittent bursts (15.1% mean ink), corrupts a stock dummy — reads as corruption, not shield. |
| `scifi/hologram` | Boost feedback | 03 | Reject | 4s floor-projector loop (origin bottom) — a display pedestal, not Boost lift. |
| `weather/fireflies` | Starfield/Corridor ambience | 04 | Reject | 100% opaque every frame — meadow grass fills the frame, not space. |
| `weather/clouds` | Starfield/Corridor ambience | 04 | Reject | ~48% opaque cover continuously — would occlude Beam/Gap in-frame. |

Ambience rejects may be revisited only as a background layer
behind the Corridor, not as an in-frame overlay (ticket 04).

## Evidence and method

| Ticket | Evidence | Result |
|---|---|---|
| 01 — scratch harness + license | `evidence/01-harness/` | 3 pass, 0 fail; `hit-flash` runs headlessly; MIT / font exclusion recorded. |
| 02 — hit + death | `evidence/02-hit-death/report.md` | 29 pass, 0 fail, 118 expects; 6 effects, 3 kept / 3 rejected. |
| 03 — Boost + score | `evidence/03-boost-score/README.md` | 18 pass, 0 fail, 202 expects; 8 effects, 5 kept / 3 rejected. |
| 04 — UI, transitions, ambience | `evidence/04-ui-transitions/README.md` | 25 pass, 0 fail, 181 expects; 8 effects, 6 kept / 2 rejected. |
| 05 — three.js compositing | `evidence/05-threejs/verdict.md` | 6 pass, 0 fail, 35 expects; works with caveats, headless only. |
| 06 — frame cost + acting timing | `evidence/06-frame-cost/report.md` + `results.json` | 11 pass, 0 fail, 130 expects; 14 kept effects, both modes; acting for 4 effects. |
| 07 — sprite-sheet + vendor-vs-depend | `evidence/07-sprite-sheet/report.md` + `trials/07-sprite-sheet/bundle-report.json` | 4 pass, 0 fail, 116 expects; sheet + 3 bundle variants measured. |

Common method: headless bun, real pixelfx API
(`createFrame` / `createFx` / `draw("back")` / `draw("front")` /
`composite`), stepped at 1/120 or whole 1/30 ticks, seed 1,
`meta.origin`. The pre-trial exploration notes are superseded
where a ticket measured the same thing: ticket 06's median-of-5
frame costs supersede the exploration's single-run probe, and
ticket 07's measured kept-14 bundle numbers supersede the
exploration's pre-verdict all-22 raw estimate. Scratch HTML
pages exist for a human browser check in every trial; none was
played in a browser.
