# 03: Debris, Fire controls, pooled projectiles, +5 Score, and Fire SFX

**What to build:** Destructible Debris drifts through the Corridor from the horizon as a real crash hazard that the player can destroy with Fire on desktop or mobile for `+5` bonus Score, complete with pooled projectiles, Fire SFX, and hit/disintegration feedback.

**Blocked by:** 02: Beams, Gap navigation, +10 Score, and crash death

**Status:** resolved

- [x] Debris spawns far at the horizon inside the Corridor (avoiding placement buried inside Beams), grows via perspective as it approaches, loops its 4-frame tumbling pixel sprite (holding frame 0 under reduced motion), and reuses instances from an object pool.
- [x] Colliding with undestroyed Debris triggers the same crash-death sequence as hitting a Beam and ends the Run.
- [x] Fire works across desktop and mobile: `Space` (with default scroll prevented), `F`, right-click (with context menu suppressed), and a dedicated mobile `FIRE` button (at least 44px touch target, visible during active Runs, never double-firing as Boost); clicks and taps on any UI control never trigger Boost or Fire.
- [x] Fire launches pooled forward projectiles along `+Z`, rate-limited to 2–3 projectiles per second with no ammo counter; projectiles ignore Beams and pass straight through them.
- [x] Destroying Debris awards `+5` bonus Score, updates the live Score HUD, plays a newly added freely licensed Fire SFX (respecting the saved mute preference, with source and license recorded alongside existing audio licenses), and runs the motion-contract feedback: 70ms flat `text`-color Debris flash, camera shake, pooled 6-frame disintegration sprite, and projected `+5` DOM Score pop (with reduced-motion fallbacks and zero Run freeze).
- [x] Headless `bun test` coverage verifies Debris spawning and pooling, Fire rate-limiting, projectile pooling, projectile pass-through against Beams, Debris destruction (`+5` Score), and Ship-vs-Debris crash detection.

## Comments

- Implemented on `feat/3d-space-runner` via commit `249b70b` (merged `009f1f1`), including CC0 synthesized `dist/assets/audio/fire.wav` recorded in `dist/assets/audio/LICENSES.md`.
- Post-review commit `429280d` fixed: multi-hit `onDebrisDestroyed` queueing before `renderFrame()`, exact quadratic band entry in `findDebrisCrashTime` (prevents vertical tunneling), chronological `planProjectileHits` (prevents one projectile ghost-saving two Debris), `resolveSafeDebrisZ` epsilon, crash-branch `stepSpeed`, `renderOrder` (`1` flash / `2` disintegrate), `Space` repeat `preventDefault()`, and dropped redundant `aria-label="Fire"`.
- Verified via `bun test`, `tsc --noEmit`, `quality`, `build:prod`, and headless Chrome CDP smoke check.
