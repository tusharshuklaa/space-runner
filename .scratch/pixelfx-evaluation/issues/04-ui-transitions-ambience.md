# 04: UI, transitions, and ambience effects (canvas-2D)

**What to build:** UI, transition, and weather candidate effects (achievement, combo counter, countdown, crt off, glitch wipe, diamond wipe, fireflies, clouds) recolored to the game's pixel palette ramp per ADR-0002 and run in canvas-2D scratch pages, so game-over overlay, Leaderboard reveal, overlay transitions, and Corridor ambience have evidence-backed VFX candidates.

**Blocked by:** 01 — Scratch harness + license check

**Status:** resolved

- [x] Each candidate effect runs in a canvas-2D scratch page and is recolored to the ADR-0002 palette ramp
- [ ] Each effect visually checked at game scale: reads clearly, palette recolor holds up
- [x] Each candidate mapped to a game moment: game-over overlay, Leaderboard reveal, overlay/screen transition, or starfield/Corridor ambience
- [x] Kept / rejected verdict recorded per effect with a one-line reason
- [x] No production code changed

## Comments

Trial: `.scratch/pixelfx-evaluation/trials/04-ui-transitions/`
(`index.html` selector page, `create-trial-player.js`, `trial-ramp.js`,
`__tests__/ui-transitions.test.ts`). Evidence:
`.scratch/pixelfx-evaluation/evidence/04-ui-transitions/` (README +
`verification.log`: clean-state `rm -rf node_modules && bun install &&
bun test` → 25 pass, 0 fail, 181 expects).

**Deviation (box 2 unchecked):** no browser/Playwright/Chromium in
this env, so no screenshots/GIFs and no visual check. "Checked at
game scale" = headless pixel analysis (full duration at 120 Hz,
opaque coverage peak/mid/final, sampled-color + exact-ramp hits)
plus meta (size vs 320×180, duration, loop) and the HTML page for a
human browser check. Text legibility at game scale is unproven.

**Palette finding:** repo defines NO pixel palette ramp (ADR-0002
mandates one, names no colors). Trial-only 8-step ramp used:
`#120a24 #2a1548 #a751cc #5f86f7 #1cc8f5 #de9af9 #b5ecfb #ffffff`
(5 hexes verbatim from `starColors`/`pipeColorPalette`). Only the
primary `palette` option is recolored (fit to each default length;
fireflies 8→6); secondary ramps (`ribbon`, `go`, `grass`, `split`)
stay stock. Ramp is a decision for the design spec, not production.

**Verdicts:** keep — ui/achievement (Leaderboard reveal),
ui/combo-counter (game-over overlay), ui/countdown (Run-start
transition), transitions/crt-off, transitions/glitch-wipe,
transitions/diamond-wipe (overlay/screen transitions). Reject —
weather/fireflies (100% opaque meadow grass every frame, not space),
weather/clouds (~48% opaque cover continuously, would occlude
Beam/Gap in-frame).
