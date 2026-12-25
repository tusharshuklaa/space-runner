# pixelfx evaluation

Status: ready-for-agent
Depends on: toolchain-bun (experiments run under bun).

## Problem Statement

I want pixelfx (patch-gg/pixelfx — 244 pixel-art VFX effects, MIT-licensed, zero dependencies) to make Space Runner's hit moments, death, boost, and score feedback feel punchy. Nobody has verified whether it actually integrates with our game (canvas-2D today, three.js after the 3D spec) or which effects are worth using. Without an evaluation, the design and 3D specs would be guessing at VFX choices.

## Solution

A time-boxed evaluation that installs pixelfx in a scratch bun project, runs candidate effects against real game moments, measures integration cost and frame cost in both canvas-2D and three.js modes, and produces a go/no-go plus a shortlist mapping effects to game events. No production code changes — the output is an evaluation document.

## User Stories

1. As a maintainer, I want to know which pixelfx effects fit Space Runner's moments (Beam clear, Debris hit, Ship death, Boost, score pop), so that the design spec can pick VFX with evidence instead of guesses.
2. As a maintainer, I want to know how pixelfx composites onto a three.js scene (canvas frame as texture on a sprite/plane vs a separate overlay layer), so that the 3D spec knows the integration shape before it starts.
3. As a maintainer, I want per-effect frame-cost numbers at desktop and throttled-mobile speeds, so that we don't ship effects that blow the frame budget.
4. As a designer, I want to see effects recolored to the game's pixel palette, so that VFX match the art direction (ADR-0002).
5. As a maintainer, I want to know whether to vendor pixelfx core + selected effects or depend on the GitHub package, so that bundle size stays small.
6. As a maintainer, I want license clarity (MIT for code and effects; the gallery font is excluded per NOTICE.md), so that we never ship an unlicensed asset.
7. As a player (future), I want hits to feel punchy with wind-up/freeze/recovery "acting", so that the game feels alive rather than sticker-like.
8. As a maintainer, I want a documented fallback if three.js compositing proves problematic, so that the evaluation ends in a decision either way.

## Implementation Decisions

- Evaluate against the pixel-art direction (ADR-0002); effects are palette-recolored to the game's ramp during trials.
- Candidate effects, shortlisted by category mapped to game moments:
  - impacts (hit flash, blunt hit, heavy landing) → Debris hit, crash
  - sci-fi (force field, jetpack, EMP blast, glitch, hologram) → Boost feedback, Ship shield-ish moments
  - spawn & death (disintegrate, poof, dissolve burn) → Ship swallowed by the Black Hole
  - pickups (coin collect, collect burst, crit number) → score pop (+10 Beam / +5 Debris)
  - UI (achievement, combo counter, countdown) → game-over overlay, leaderboard reveal
  - transitions (crt off, glitch wipe, diamond wipe) → overlay/screen transitions
  - weather (fireflies, clouds) → starfield/Courridor ambience candidates
- Integration shapes to trial:
  1. pixelfx canvas frame composited as a three.js texture on a sprite/plane inside the scene
  2. sprite-sheet export (`tools/render.mjs --sheet`) for engine-style use
  3. vendoring `src/core` + selected effect files vs depending on the GitHub package
- Measure: frame time per effect at the library's 120 Hz simulation rate on desktop and CPU-throttled mobile; bundle-size delta per integration shape.
- Record the "acting" timing data (wind-up / freeze / recovery) for hit moments — the design spec will choreograph around these numbers.
- Output: an evaluation document (committed under this spec's folder) containing go/no-go, a shortlist table (effect → game moment → integration shape → frame cost), and a vendor-vs-depend recommendation.

## Testing Decisions

- No production tests; the evaluation is measurement plus recorded evidence (screenshots/GIFs, frame-cost numbers) in the output document.
- Each candidate effect is run in a scratch page and visually checked: does it read at game scale, does the palette recolor hold up?
- Frame-cost measurements use one reproducible method (same device, same throttle setting) so numbers are comparable across effects.

## Out of Scope

- Integrating pixelfx into the game itself (the design and 3D specs own that).
- Authoring new pixelfx effects (pixelfx ships its own authoring skill; a possible follow-up, not this spec).
- Replacing the audio stack.

## Further Notes

- pixelfx installs via `bun add github:patch-gg/pixelfx`; it also publishes sprite sheets for any engine, which matters if three.js compositing fails and we fall back.
- If the evaluation says no-go for three.js compositing, the fallback is sprite-sheet overlays or hand-rolled effects — record that decision in the output document, not in code.
