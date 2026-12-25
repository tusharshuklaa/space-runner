# Pixel-art design direction

Status: ready-for-agent
Depends on: toolchain-bun. The pixelfx evaluation informs VFX choices but is not a hard blocker — VFX moments are specified as "pending shortlist" if the evaluation lands later.

## Problem Statement

Space Runner's current look — an SVG UFO sprite, CSS-gradient beams, Google-Fonts HUD text, a static starfield canvas — is dated, inconsistent, and doesn't make playing feel fun. PRODUCT.md commits to evolving beyond the v1.2 look, and the revamp needs a design direction the 3D rewrite can build on: palette, assets, motion, HUD, overlays, and accessibility, decided together so assets and animation stay consistent.

## Solution

Adopt a pixel-art retro direction (ADR-0002): pixel sprites for the Ship and Debris, pixel-textured Beams, one cohesive retro palette ramp, a pixel font for HUD and overlays, and choreographed motion for the moments that matter (Boost, Beam clear, Debris hit, death, score pop). Redesign the start overlay, game-over screen, settings modal, and leaderboard for clarity and appeal. Every visual decision is written as an asset-and-motion contract the 3D spec consumes; this spec does not implement the 3D scene.

## User Stories

1. As a player, I want a cohesive pixel-art look, so that the game feels like a crafted arcade object instead of a web page.
2. As a player, I want the Ship to read clearly at a glance (distinct silhouette and color), so that I always know where I am in the Corridor.
3. As a player, I want Boost to have visible feedback (thruster puff, slight tilt), so that my input feels connected to the Ship's movement.
4. As a player, I want Beam clears and Debris hits to punch (flash, pop, short shake), so that success and failure feel earned.
5. As a player, I want a death sequence — the Ship pulled toward the Black Hole, stretched, then swallowed — so that game over is dramatic and thematic instead of abrupt.
6. As a player, I want score pops (+10 Beam, +5 Debris) to be readable and exciting, so that progression is visible mid-Run.
7. As a player on mobile, I want the HUD and buttons to stay legible at small sizes, so that I can play comfortably.
8. As a player who prefers reduced motion, I want calmer animation, so that the game doesn't hurt me.
9. As a colorblind player, I want Beams, Debris, and the HUD distinguishable without relying on hue alone, so that I can play.
10. As a player, I want pinch-zoom enabled (no viewport lock), so that the page respects my device settings.
11. As a maintainer, I want one palette ramp and one font choice, so that assets stay consistent as they are produced.
12. As a maintainer, I want the asset list (Ship, Debris, Beam, Black Hole vortex, starfield, UI icons) defined with sizes and frame counts, so that art production is bounded.
13. As a maintainer, I want motion decisions written as moments with timings, so that the 3D spec and the animation work share one source of truth.

## Implementation Decisions

- Palette: one retro ramp (dark→bright, roughly 6–8 stops) covering Ship, Beams, Debris, Black Hole, stars, and HUD; every pixelfx effect used later is recolored to this ramp (per ADR-0002 and the evaluation shortlist).
- Font: a pixel font for all game text (candidate: keep Press Start 2P, retire BungeeOutline); HUD numbers use monospaced/tabular digits so changing scores don't shift layout (AGENTS.md layout-stability rule).
- Assets, produced fresh as pixel art (existing SVG UFO replaced): Ship sprite with Boost/thruster frames, Debris sprite(s), Beam texture with Gap opening, Black Hole vortex animation, starfield treatment, UI icons (settings, sound/mute). Audio is kept as-is pending the license flag below.
- Motion moments and timings (transform/opacity-only where possible; all respect `prefers-reduced-motion`):
  - Boost → thruster puff + slight Ship tilt, short duration
  - Beam clear → flash + score pop
  - Debris hit → hit-flash + short shake + disintegrate VFX (pixelfx shortlist)
  - Death → pull/stretch toward the Black Hole near the Event Horizon, then swallow + game-over overlay animation
  - Settings modal open/close choreography
- HUD and overlays: start overlay (title, control legend — placeholder for the 3D Boost/Fire mapping), game-over screen (Score, Personal Best, leaderboard top list), settings modal (music toggle, reset local scores, sign-in slot reserved for the cloud-profiles spec), leaderboard rendering (score + date; the current dot-leader alignment may become a grid).
- Accessibility: remove the `user-scalable=0` viewport lock; focus states on every button; contrast-safe palette check (colorblind pass); reduced-motion fallbacks for every moment above; touch targets ≥44px for mobile buttons.

## Testing Decisions

- Visual verification in a local browser at desktop and mobile widths.
- Worst-case UI stress: very long score/date strings, empty leaderboard, music off, reduced-motion on — nothing shifts, overlaps, or truncates.
- Reduced-motion and keyboard-focus checks are part of the review pass.
- No unit tests (visual domain); the contract is the asset list + motion moments, verified by review.

## Out of Scope

- 3D scene implementation (the 3D spec owns that).
- pixelfx integration mechanics (the evaluation spec owns feasibility; this spec owns selection).
- Audio/music changes beyond the license flag.
- New gameplay mechanics.

## Further Notes

- bgMusic.ogg (Jarico - Island, No Copyright Sounds) has no documented redistribution license — PRODUCT.md flags this. The asset pass must replace it with a freely-licensed track or obtain permission; treat as a blocking sub-item before the game ships publicly.
- The pixelfx evaluation feeds the VFX shortlist here; if it lands after this spec, mark VFX moments "pending shortlist" and fill them in when the evaluation completes.
