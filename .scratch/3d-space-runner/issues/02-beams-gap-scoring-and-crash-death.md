# 02: Beams, Gap navigation, +10 Score, and crash death

**What to build:** Beams (impervious to Fire) with randomized Gaps spawn at the horizon and rush toward the Ship in perspective, restoring the core Flappy-Bird-in-space skill challenge with `+10` Score per cleared Beam and full crash-death feedback on contact.

**Blocked by:** 01: 3D Corridor, Ship flight, Boost, and Black Hole Event Horizon

**Status:** resolved

- [x] Beams span the Corridor with one randomized vertical Gap (initially ~25% of Corridor height), spawn far at the horizon so they appear small and grow via perspective as they approach, and are reused from an object pool rather than allocated per spawn.
- [x] Beams render with nearest-filtered pixel Beam tiles, solid side rails, and bright Gap cap lips per the pixel asset contract, remaining clearly distinct from the Ship and backdrop without relying on hue alone.
- [x] Flying through a Beam's Gap awards `+10` Score, updates the live Score HUD, and plays the Beam-clear screen-edge flash and projected `+10` DOM Score pop (with reduced-motion alternatives).
- [x] Colliding with a Beam triggers crash death: Ship hit silhouette and camera shake flowing into the Black Hole pull, stretch, and swallow sequence, ending the Run with music stop, hit SFX, and game-over overlay (skippable after the contract threshold without starting a new Run or triggering Play Again from a held key).
- [x] Ending a Run saves Score to the local top-5 (`tsSRLB`), updates Personal Best, and syncs through the existing cloud Profile, global Leaderboard, and sign-in hint flows without blocking gameplay.
- [x] Headless `bun test` coverage simulates multi-Beam Runs and verifies spawn scheduling, Gap bounds, clearance `+10` scoring, Beam collision detection, and Run reset.

## Comments

- Implemented on `feat/3d-space-runner` via commit `28c94fd` (merged `04f4142`).
- Post-review commit `429280d` aligned `beamClearOffsetZ` to `15` (camera Z pass), moved `.clearStrip3d` to bottom exit edge (`5vh`), flushed `onBeamClear` before `renderFrame()`, replaced `step(1)` fallback with `skipDeath(true)`, and aligned swept epsilon checks.
- Verified via `bun test`, `tsc --noEmit`, `quality`, `build:prod`, and headless Chrome CDP smoke check.
