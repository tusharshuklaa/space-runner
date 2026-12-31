# 05: Score-driven difficulty ramp

**What to build:** A smooth, Score-driven difficulty progression that ramps forward travel speed, Beam Gap tightness, and Debris density up to a fair ceiling as a Run progresses, resetting cleanly on every new Run.

**Blocked by:** 02: Beams, Gap navigation, +10 Score, and crash death; 03: Debris, Fire controls, pooled projectiles, +5 Score, and Fire SFX

**Status:** resolved

- [x] Forward Corridor travel speed, Beam Gap tightness, and Debris spawn density scale smoothly with the current Run's Score along a continuous curve capped at an explicit ceiling.
- [x] At maximum difficulty (ceiling), Beam Gaps remain comfortably passable by the Ship and Debris patterns remain clearable with Fire or dodging without unavoidable overlap with Beams.
- [x] Starting a new Run resets difficulty cleanly back to baseline initial values.
- [x] Headless `bun test` coverage verifies monotonic scaling from baseline to ceiling, strict ceiling clamping at high Scores, Ship passability through ceiling-tight Gaps, and reset between Runs.

## Comments

- Implemented on `feat/3d-space-runner` via commit `d42c41f` (merged `03e3d8d`). Quadratic ease-out curve in `src/scripts/game3d/compute-difficulty.ts` (`CEILING_SCORE = 400`).
- Baseline → ceiling: `forwardSpeed` `14 → 24`, `beamGapHeight` `3 → 2.5` (2.27× Ship height), `beamSpawnIntervalMs` `2500 → 1400`, `debrisSpawnIntervalMs` `1800 → 900` (2.5× `fireCooldownMs`).
- Post-review commit `429280d` ensured crash path uses pre-hit `stepSpeed` and fixed `resolveSafeDebrisZ` epsilon.
- Verified via `bun test`, `tsc --noEmit`, `quality`, and `build:prod`.
