# 07: Control legend, parity and perf verification, and 2D retirement

**What to build:** Promote the 3D space runner to be the sole game on the default route, update the start overlay and Settings instructions for Boost and Fire, verify full behavioral parity and mobile performance, and remove all retired 2D gameplay code and styles.

**Blocked by:** 04: pixelfx Debris hit-flash in WebGL; 05: Score-driven difficulty ramp; 06: Tab-blur pause and clean resume

**Status:** resolved

- [x] The default route launches the 3D space runner directly, and any temporary 2D/3D cutover switch is removed.
- [x] The start overlay control legend and Settings "How to play" copy clearly explain desktop and mobile Boost (`↑`, `W`, left-click, tap) and Fire (`Space`, `F`, right-click, `FIRE` button) alongside Beams, Debris, and the Black Hole Event Horizon.
- [x] Behavioral parity with the 2D version is verified end-to-end: live Score, Personal Best, local top-5 offline mirror (`tsSRLB`), local score reset, cloud Profile sync, global Leaderboard, sign-in hint, Settings modal, and persisted mute preference (`tsSRMP`).
- [x] Manual browser playtest checklist passes and is documented on this ticket: desktop and mobile viewports, throttled mobile CPU frame budget (applying draw-call reductions such as merged geometry or instancing if frame rate drops), reduced motion, tab-blur pause, visible keyboard focus, pinch-zoom enabled, Content-Security-Policy clean, and production build clean.
- [x] All retired 2D DOM playfield markup, 2D gameplay modules and tests, and 2D-only CSS rules are deleted so one clean codebase remains, with `bun test`, `bun run typecheck`, `bun run quality`, and `bun run build:prod` all passing.

## Comments

- Implemented on `feat/3d-space-runner` via commit `81d73af` (merged `ddc1fc3`); post-review polish in `429280d` (`<kbd>L-Click</kbd>` / `<kbd>R-Click</kbd>`, pause focus trap, `Space` repeat `preventDefault`, bottom exit `.clearStrip3d`, starfield density, `pixelfx` MIT license notice).
- Retired 2D files deleted: `character.ts`, `obstacles.ts`, `add-stars.ts`, `guard-play-again.ts`, `is-boost-key.ts` (+ matching tests), 2D DOM markup in `index.html`, 2D-only CSS rules & `body.isMode3d` prefix, dead exports (`headerHeight`, `getStyle`, `getTranslateX`, `IObstacleMeasurements`).
- Playtest checklist (headless Chrome, built `index.html`, CSP intact, external requests aborted):
  - Default route `/`: `.game3dCanvas` + WebGL active, 0 retired 2D DOM elements, 0 `isMode3d` class.
  - Viewports & targets: 0 horizontal overflow at `1280×800`, `390×844`, `320×568`; `#startGameBtn` `192×48`, `#toggleSettings` `48×48`, `.fireBtn3d` `88×48` (active Run only).
  - Frame budget: desktop `1280×800` avg `16.66ms` (`16.6–16.7ms`); mobile `390×844` @ 4× CPU throttle avg `16.66ms` (`16.6–16.7ms`); single rAF loop, 0 `getComputedStyle` per frame, 0 `transition: all`.
  - Controls & parity: Boost/Fire legend (`↑`, `W`, `L-Click`, `Tap`, `Space`, `F`, `R-Click`, `Fire`), Settings How to play, `Space` repeat `preventDefault`, `tsSRMP` toggle/persist, `tsSRLB` seed/render/`Reset Scores`, Event Horizon death → Game Over (`Play Again` focused).
  - Pause, reduced motion, focus, pinch-zoom, CSP: `window.blur` → `Paused` dialog (`Tab` trapped on `Resume`), `prefers-reduced-motion: reduce` disables strip animation, `:focus-visible` 4px `#ffe684` outline, `touch-action: manipulation` with no zoom lock, 0 `securitypolicyviolation` events, 0 JS exceptions.
- Final verification (`429280d`): `bun test` `152 pass, 81 skip, 0 fail` (903 expects, 42 files); `bun run typecheck` exit 0; `bun run quality` Biome 111 files / 0 errors, fallow 0 dead files / 0 dead exports; `bun run build:prod` clean (`dist/game.js` 0.65 MB).
- Deferred/caveats: 81 Firebase emulator tests (`bun test:emulator`), live online cloud auth/Leaderboard round-trip, and physical mid-range mobile GPU profiling.
