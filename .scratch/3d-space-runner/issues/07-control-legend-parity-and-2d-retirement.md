# 07: Control legend, parity and perf verification, and 2D retirement

**What to build:** Promote the 3D space runner to be the sole game on the default route, update the start overlay and Settings instructions for Boost and Fire, verify full behavioral parity and mobile performance, and remove all retired 2D gameplay code and styles.

**Blocked by:** 04: pixelfx Debris hit-flash in WebGL; 05: Score-driven difficulty ramp; 06: Tab-blur pause and clean resume

**Status:** ready-for-agent

- [ ] The default route launches the 3D space runner directly, and any temporary 2D/3D cutover switch is removed.
- [ ] The start overlay control legend and Settings "How to play" copy clearly explain desktop and mobile Boost (`↑`, `W`, left-click, tap) and Fire (`Space`, `F`, right-click, `FIRE` button) alongside Beams, Debris, and the Black Hole Event Horizon.
- [ ] Behavioral parity with the 2D version is verified end-to-end: live Score, Personal Best, local top-5 offline mirror (`tsSRLB`), local score reset, cloud Profile sync, global Leaderboard, sign-in hint, Settings modal, and persisted mute preference (`tsSRMP`).
- [ ] Manual browser playtest checklist passes and is documented on this ticket: desktop and mobile viewports, throttled mobile CPU frame budget (applying draw-call reductions such as merged geometry or instancing if frame rate drops), reduced motion, tab-blur pause, visible keyboard focus, pinch-zoom enabled, Content-Security-Policy clean, and production build clean.
- [ ] All retired 2D DOM playfield markup, 2D gameplay modules and tests, and 2D-only CSS rules are deleted so one clean codebase remains, with `bun test`, `bun run typecheck`, `bun run quality`, and `bun run build:prod` all passing.
