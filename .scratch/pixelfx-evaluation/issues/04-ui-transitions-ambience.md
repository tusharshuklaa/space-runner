# 04: UI, transitions, and ambience effects (canvas-2D)

**What to build:** UI, transition, and weather candidate effects (achievement, combo counter, countdown, crt off, glitch wipe, diamond wipe, fireflies, clouds) recolored to the game's pixel palette ramp per ADR-0002 and run in canvas-2D scratch pages, so game-over overlay, Leaderboard reveal, overlay transitions, and Corridor ambience have evidence-backed VFX candidates.

**Blocked by:** 01 — Scratch harness + license check

**Status:** ready-for-agent

- [ ] Each candidate effect runs in a canvas-2D scratch page and is recolored to the ADR-0002 palette ramp
- [ ] Each effect visually checked at game scale: reads clearly, palette recolor holds up
- [ ] Each candidate mapped to a game moment: game-over overlay, Leaderboard reveal, overlay/screen transition, or starfield/Corridor ambience
- [ ] Kept / rejected verdict recorded per effect with a one-line reason
- [ ] No production code changed