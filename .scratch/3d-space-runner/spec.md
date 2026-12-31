# 3D space runner: three.js rewrite

Status: resolved
Depends on: toolchain-bun (hard), pixel-art-design (hard — assets/palette/motion contract), pixelfx-evaluation (hard — VFX shortlist). cloud-profiles is soft: its client module is reused and wired in after it lands.

## Problem Statement

The current game is 2D DOM/CSS: obstacles are divs animated with transforms, physics is two `setInterval` loops at 10ms that read `getComputedStyle` every tick, and depth is fake. It has a performance ceiling, feels dated, and cannot express the fantasy the maintainer wants: a spaceship traveling through space, seen from a diagonal camera with real depth — Debris small at the horizon, growing as it approaches — a massive Black Hole below pulling the Ship down, and a second action (Fire at Debris) beyond the classic single-input jump.

## Solution

Rebuild the game in three.js as a full 3D endless runner, retiring the 2D version after behavioral parity. The Ship flies into the scene; a perspective camera sits behind and above it at a ~20–30° downward tilt and dollies with the Ship, so the Ship stays anchored in the foreground while Beams and Debris rush in from the horizon, growing as they approach. Boost (↑/W/left-click/tap) lifts the Ship; Fire (Space/F/right-click/FIRE button) destroys Debris for bonus Score. A Black Hole vortex hangs below the Corridor, pulling the Ship down constantly; sinking past the Event Horizon swallows the Ship and ends the Run. Beams remain the core skill test. Pixel-art assets and pixelfx VFX come from the design and evaluation specs. Guest play stays local; cloud profiles wire in through the cloud-profiles module.

## User Stories

1. As a player, I want to fly a Ship through a 3D space Corridor, so that the game feels like traveling through space, not sliding across a flat screen.
2. As a player, I want obstacles to appear small at the horizon and grow as they approach, so that I get true depth cues and can react in time.
3. As a player, I want to see the game from a diagonal angle above the Ship, so that I perceive both forward motion and the Corridor's volume.
4. As a player, I want Boost (↑/W/left-click) to lift the Ship with clear visual feedback, so that dodging Beams feels responsive.
5. As a player, I want Fire (Space/F/right-click, or the mobile FIRE button) to destroy Debris for bonus points, so that I have a second way to engage.
6. As a player, I want Beams to remain the core challenge — fly through the Gap, earn Score — so that the skill-chasing essence of Flappy-Bird-in-space survives.
7. As a player, I want Debris I don't shoot to crash me, so that ignoring Debris is a real risk, not a free pass.
8. As a player, I want a massive Black Hole below the Corridor that pulls me down, so that falling has an in-world reason and stakes.
9. As a player, I want to be swallowed when I sink past the Event Horizon, so that death is dramatic and thematic.
10. As a player on mobile, I want tap-anywhere-to-Boost plus a dedicated FIRE button, so that both actions work comfortably by thumb.
11. As a keyboard player, I want Space to never scroll the page and right-click to never open a context menu, so that inputs never fight the browser.
12. As a player, I want difficulty to rise with my Score (faster travel, tighter Gaps, denser Debris), so that Runs get harder as I improve.
13. As a player, I want my Score, Personal Best, and Leaderboard visible during and after a Run, so that I can chase mastery — locally, plus globally when signed in.
14. As a player, I want the game to pause when I switch tabs, so that I don't die while away.
15. As a player on a slow device, I want a stable frame rate, so that the revamp doesn't make performance worse than before.
16. As a returning player, I want the controls explained on the start overlay, so that the new Boost/Fire mapping is discoverable.
17. As a maintainer, I want the simulation separated from rendering, so that game logic is testable without a browser.
18. As a maintainer, I want the 2D game removed after parity, so that there is one codebase to maintain.

## Implementation Decisions

- Engine: three.js, tree-shaken imports (no global namespace import), bundled by bun. Library evaluation was folded in here per the dropped perf task: three.js is chosen for WebGL rendering and camera control; PixiJS/Phaser/Kaplay were rejected as 2D-first and fighting the depth requirement.
- Camera: one PerspectiveCamera at a fixed offset behind and above the Ship, tilted ~20–30° downward; it dollies with the Ship's forward motion so the Ship stays anchored in the lower-center foreground. No orbit controls, no chase-cam sway. Perspective projection supplies the depth effect (distant Debris small → growing as they near) for free. Confirmed with the maintainer: Ship foreground, obstacles rushing in from the horizon and growing, angled dolly-follow camera.
- World axes: +Z = flight direction (the Ship travels into the scene, forward motion is automatic and never stops); +Y = up (the Boost axis). The Black Hole sits below the Corridor at −Y, visible at the bottom of the frame as an animated vortex.
- Physics: frame-rate-independent (dt-based) integration in a simulation module separate from rendering; constant downward pull (the old gravity constant, retuned into world units); Boost = one discrete upward impulse per press, no hold-to-rise; projectiles travel forward and are pooled.
- Obstacles:
  - Beams — unshootable barriers spanning the Corridor with one Gap; Gap altitude randomized, Gap height ~25% of Corridor height (carried from v1.2); clearing a Beam = +10 Score.
  - Debris — destructible obstacles drifting in the Corridor; destroying = +5 bonus Score; colliding with undestroyed Debris = crash.
  - Both spawn far at the horizon and move toward the camera. Projectiles ignore Beams (pass through).
- Shooting: rate-limited to 2–3 shots/second, no ammo counter; destroying Debris plays a disintegrate/impact VFX (pixelfx shortlist) plus a score pop.
- Difficulty ramp: forward speed, Gap tightness, and Debris density scale with Score on a smooth curve with a ceiling — per PRODUCT.md's rising-challenge principle.
- Death: sinking below the Event-Horizon plane = swallowed (the Ship gets a pull/stretch visual near the horizon, then the death sequence); hitting a Beam or undestroyed Debris = crash. Both end the Run and show the game-over overlay.
- Controls (settled mapping): ↑/W = Boost; Space + F = Fire; left-click = Boost; right-click = Fire (context menu suppressed); mobile: tap anywhere = Boost except on UI elements, dedicated FIRE button = Fire. Space is preventDefault'd; clicks on UI (Play, settings, sign-in, FIRE button) never trigger Boost/Fire, and the FIRE button never double-fires as Boost.
- Rendering/perf rules (absorbing the dropped perf audit — these patterns are forbidden in the rewrite):
  - Single `requestAnimationFrame` loop; no `setInterval` game loops.
  - Zero DOM style reads/writes in the frame path (no `getComputedStyle` per tick).
  - Object pooling for Debris, projectiles, and VFX instances.
  - Nearest-filtered (pixelated) textures per ADR-0002.
  - Resize handled without tearing down the scene.
  - Pause on tab blur; frame budget checked on throttled mobile during playtest.
- Visuals: pixel-art assets from the design spec's contract (Ship sprite + thruster frames, Debris sprites, Beam texture, Black Hole vortex animation, starfield treatment); pixelfx VFX per the evaluation shortlist, palette-recolored.
- Audio: keep existing background music and hit SFX pending the design spec's license flag; add a Fire sound.
- HUD/UI: Score with +10/+5 pops, Personal Best, global Leaderboard (cloud-profiles module), start overlay with control legend, game-over overlay, settings modal (music, reset local, sign-in slot).
- Parity and retirement: the 3D build must reproduce the 2D game's scoring and leaderboard behavior (local `tsSRLB` top-5 kept as the offline mirror), then the 2D DOM code and its styles are removed.

## Testing Decisions

- Simulation logic — spawn scheduling, difficulty curve, collision, scoring, Event-Horizon death, shot rate-limiting — is pure and tested with `bun test` at the simulation seam, the highest seam: simulate a Run headlessly and assert outcomes.
- Good tests assert external Run behavior (Score after N Beams, death conditions, merge with the cloud module), not three.js internals.
- Rendering is verified by a manual playtest checklist: desktop and mobile widths, throttled CPU, reduced motion, tab-blur pause.
- No prior art; the toolchain spec establishes the `bun test` convention this spec follows.

## Out of Scope

- Cloud backend implementation (cloud-profiles owns it; this spec only wires the module).
- New pixelfx effect authoring.
- Multiplayer, power-ups beyond Debris shooting, meta-progression beyond the difficulty ramp.
- Audio license resolution (the design spec's asset pass owns that flag).

## Further Notes

- The dropped bugs/perf audit tasks land here as rules: the 2D game's known problems (10ms `setInterval` + `getComputedStyle` thrash, no rAF sync, static starfield redraw on resize, resize-triggered full `init()` re-runs) are exactly what the perf rules above forbid.
- Camera framing was confirmed with the maintainer during revive planning (ship foreground, obstacles grow from the horizon, angled dolly-follow camera).
- If three.js bundle size or mobile frame rate proves problematic during playtest, the fallback is reducing draw calls (merged geometry, instancing) before considering a different engine.

## Comments

- Implemented across Tickets 01–07 on integration branch `feat/3d-space-runner` (not on `main`):
  - T01 (`7066438`): 3D Corridor, Ship flight, Boost, Black Hole Event Horizon, pure `dt`-independent simulation
  - T02 (`28c94fd`, merged `04f4142`): pooled Beams, Gap `+10` scoring, crash death & shake
  - T03 (`249b70b`, merged `009f1f1`): pooled Debris & projectiles, Fire controls, `+5` bonus, CC0 `fire.wav`
  - T04 (`365f50c`, merged `046f7f9`): per-effect `pixelfx` `impacts/hit-flash` recolored to 8-stop ramp, WebGL2 headless Chrome proof
  - T05 (`d42c41f`, merged `03e3d8d`): score-driven difficulty ramp (`CEILING_SCORE = 400`, passability invariants)
  - T06 (`cfcf8d8`, merged `c813ba9`): tab-blur pause & zero-`dt` resume
  - T07 (`81d73af`, merged `ddc1fc3`): default 3D route, Boost/Fire legend & How to play, parity playtest, 2D retirement
  - Post-review fixes (`429280d`): multi-hit Debris events before `renderFrame()`, crash-path `stepSpeed`, exact quadratic Debris band entry & chronological projectile hits, `resolveSafeDebrisZ` epsilon, hit-flash/disintegrate `renderOrder`, `beamClearOffsetZ: 15` & bottom `.clearStrip3d`, pause overlay `Tab` focus trap & WAAPI pause, `Space` repeat `preventDefault`, `skipDeath(true)`, Euclidean shake distance, viewport-density starfield, `pixelfx` MIT license notice (`dist/assets/THIRD_PARTY_LICENSES.md`), `<kbd>L-Click</kbd>` legend polish.
- Verification (`429280d`): `bun test` `152 pass, 81 skip, 0 fail` (903 expects, 42 files); `bun run typecheck` exit 0; `bun run quality` Biome 111 files / 0 errors, fallow 0 dead files / 0 dead exports; `bun run build:prod` clean; headless Chrome CDP smoke check (CSP intact, external URLs aborted) 0 CSP violations, 0 JS exceptions, desktop & 4× CPU mobile `390×844` avg `16.66ms`.
- Not checked / remaining risks: 81 Firebase emulator tests (`bun test:emulator`), live cloud auth/Leaderboard round-trip, and physical mid-range phone GPU profiling.
