# 01: 3D Corridor, Ship flight, Boost, and Black Hole Event Horizon

**What to build:** A playable 3D Run alongside the existing 2D version (accessible via a small opt-in switch until parity cutover), where the Ship flies forward through a starry 3D Corridor above a pulling Black Hole and the player Boosts to stay above the Event Horizon until swallowed.

**Blocked by:** None (can start immediately; assumes the pixel visual, motion, and overlay contracts are in place).

**Status:** resolved

- [x] Tree-shaken `three.js` rendering runs on a single `requestAnimationFrame` loop with zero `setInterval` game loops and zero DOM style reads or writes per frame; resizing the viewport updates framing cleanly without tearing down the scene.
- [x] A fixed perspective camera sits behind and above the Ship at roughly a 20–30° downward tilt and dollies along `+Z` with the Ship's constant forward motion, keeping the Ship anchored in the lower-center foreground above the animated Black Hole vortex and Event Horizon rim at `-Y`, backed by the crisp pixel starfield.
- [x] All 3D sprites and textures use nearest filtering with mipmaps disabled and sRGB color space per the pixel-art direction; reduced motion holds idle Ship and Black Hole animations on frame 0 and replaces motion-heavy death/Boost choreography with the reduced-motion alternatives from the motion contract.
- [x] A pure, frame-rate-independent (`dt`-based) simulation module separated from rendering models continuous forward travel, constant downward Black Hole pull, discrete upward Boost impulses (one lift per press, no hold-to-rise), and Event Horizon swallow detection.
- [x] Boost works via `↑`, `W`, left-click, and mobile tap anywhere outside UI controls, triggering the Ship's Boost tilt and thruster puff feedback; pressing Play, Settings, or other UI controls never triggers Boost.
- [x] Sinking past the Event Horizon plays the pull, stretch, and swallow death sequence, stops music and plays the hit SFX when sound is enabled, commits Score before animating, lets the player skip after the contract threshold without starting a new Run, and returns cleanly to the game-over overlay with existing local top-5 (`tsSRLB`) and cloud Profile hooks intact.
- [x] The existing 2D version remains intact and playable on the default route until retirement, keeping lint, typecheck, and dead-code checks green.
- [x] Headless `bun test` coverage verifies `dt`-independent physics stepping, discrete Boost impulses, downward Black Hole pull, and Event Horizon death.

## Comments

- Implemented on `feat/3d-space-runner` via commit `7066438` (`?mode=3d` opt-in switch; promoted to default route and 2D retired in Ticket 07).
- Post-review commit `429280d` updated starfield density/pixel snapping to match `asset-contract.md` (1 per 650 logical px², exact 70/24/6 color ratios) and Euclidean camera-to-Ship shake distance.
- Verified: `bun test`, `bun run typecheck`, `bun run quality`, `bun run build:prod`, and headless Chrome WebGL2 smoke check. Physical-device feel check pending.
