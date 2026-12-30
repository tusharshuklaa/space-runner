# 03: Boost + score-pop effects, palette-recolored (canvas-2D)

**What to build:** Sci-fi and pickup candidate effects (force field, jetpack, EMP blast, glitch, hologram, coin collect, collect burst, crit number) recolored to the game's pixel palette ramp per ADR-0002 and run in canvas-2D scratch pages, so Boost feedback and Score pops (+10 Beam clear / +5 Debris) have evidence-backed VFX candidates.

**Blocked by:** 01 — Scratch harness + license check

**Status:** resolved

- [x] Each candidate effect runs in a canvas-2D scratch page and is recolored to the ADR-0002 palette ramp
- [ ] Each effect visually checked at game scale: reads clearly, palette recolor holds up
- [x] Each candidate mapped to a game moment: Boost feedback, Ship shield-ish moment, or Score pop
- [x] Kept / rejected verdict recorded per effect with a one-line reason
- [x] No production code changed

## Comments

- Deviation: no browser/Playwright/Chromium/`node:canvas` in this env (verified). No screenshots/GIFs, no visual check done — box 2 left unchecked. Substitute: headless pixel analysis (full duration at 120 Hz, `createFx`/`draw`/`composite`) + meta/coverage/frame-cost + `index.html` for human browser check. See `../evidence/03-boost-score/README.md` + `verification.log` (clean install, 18 pass).
- Palette finding: ADR-0002 names no ramp and repo defines none. Trial-only 8-step ramp in `trials/03-boost-score/trial-ramp.js` (starColors-anchored `#a751cc/#de9af9/#f9e0f9`, ends `#14031f`/`#f9e0f9`), nearest stock `PAL` = `arcane`; `fit()` resamples to effect default length (glitch 7 steps: indices 0,1,2,4,5,6,7). Secondary ramps + stock `actor: 2` dummy not recolored. Ramp is a design-spec decision, not production palette.
- Kept: `scifi/force-field` (shield dome), `scifi/jetpack` (Boost), `ui/coin-collect` (+10), `pickups/collect-burst` (+5), `ui/crit-number` (+10/+5 text verified). Rejected: `scifi/emp-blast` (3.2s discharge, too slow), `scifi/glitch` (intermittent corruption on dummy), `scifi/hologram` (4s floor projector, not Boost).
- Score note: production code awards Beam +10 only; Debris +5 is target mapping from task/spec, not current code.
