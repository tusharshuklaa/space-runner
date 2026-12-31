# 06: Tab-blur pause and clean resume

**What to build:** Automatic pausing whenever the player switches tabs or the window loses focus during an active Run, preventing deaths while away and resuming cleanly with no `dt` spike.

**Blocked by:** 01: 3D Corridor, Ship flight, Boost, and Black Hole Event Horizon

**Status:** resolved

- [x] Switching to another tab or blurring the window during an active Run immediately pauses simulation stepping, animation timers, Run input handling, and background music.
- [x] Returning to the tab presents a clear, accessible paused state (pixel-styled, keyboard focusable, touch target at least 44px) so the Ship does not drop before the player is ready to resume.
- [x] Resuming restarts simulation stepping with zero accumulated `dt` spike and restores background music only when the player's music preference is on.
- [x] Blurring while on the start overlay, game-over overlay, Settings modal, or after a Run has already ended does not put the game into a broken or stuck paused state.
- [x] Headless `bun test` coverage verifies pause/resume state transitions, suppressed Boost/Fire actions while paused, audio pause/resume behavior, and zero-`dt` resumption.

## Comments

- Implemented on `feat/3d-space-runner` via commit `cfcf8d8` (merged `c813ba9`).
- Post-review commit `429280d` added `Tab`/`Shift+Tab` focus trap in `create-pause-overlay.ts` (with unit tests in `create-pause-overlay.test.ts`) and `setPaused(paused)` for DOM Beam-clear/Debris WAAPI pops & timers.
- Verified via `bun test`, `tsc --noEmit`, `quality`, `build:prod`, and headless Chrome CDP smoke check (blur → `Paused` dialog, `Tab` trapped on `Resume`, clean zero-spike resume).
