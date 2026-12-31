# 06: Tab-blur pause and clean resume

**What to build:** Automatic pausing whenever the player switches tabs or the window loses focus during an active Run, preventing deaths while away and resuming cleanly with no `dt` spike.

**Blocked by:** 01: 3D Corridor, Ship flight, Boost, and Black Hole Event Horizon

**Status:** ready-for-agent

- [ ] Switching to another tab or blurring the window during an active Run immediately pauses simulation stepping, animation timers, Run input handling, and background music.
- [ ] Returning to the tab presents a clear, accessible paused state (pixel-styled, keyboard focusable, touch target at least 44px) so the Ship does not drop before the player is ready to resume.
- [ ] Resuming restarts simulation stepping with zero accumulated `dt` spike and restores background music only when the player's music preference is on.
- [ ] Blurring while on the start overlay, game-over overlay, Settings modal, or after a Run has already ended does not put the game into a broken or stuck paused state.
- [ ] Headless `bun test` coverage verifies pause/resume state transitions, suppressed Boost/Fire actions while paused, audio pause/resume behavior, and zero-`dt` resumption.
