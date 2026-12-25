# 02: Hit + death effects, palette-recolored (canvas-2D)

**What to build:** Impact and spawn/death candidate effects (hit flash, blunt hit, heavy landing, disintegrate, poof, dissolve burn) recolored to the game's pixel palette ramp per ADR-0002 and run in canvas-2D scratch pages, so Debris hit, crash, and Ship swallowed by the Black Hole have evidence-backed VFX candidates.

**Blocked by:** 01 — Scratch harness + license check

**Status:** ready-for-agent

- [ ] Each candidate effect runs in a canvas-2D scratch page and is recolored to the ADR-0002 palette ramp
- [ ] Each effect visually checked at game scale: reads clearly, palette recolor holds up
- [ ] Each candidate mapped to a game moment: Debris hit, crash, or Ship swallowed at the Event Horizon
- [ ] Kept / rejected verdict recorded per effect with a one-line reason
- [ ] No production code changed