# 02: Run feedback motion contract

**What to build:** A timed, accessible motion contract for the key Run moments, so Boost, success, impact, and death feel deliberate and connected to play.

**Blocked by:** 01: Pixel visual foundation and asset pack.

**Status:** resolved

- [x] Specify triggers, timing, and choreography for Boost puff/Ship tilt, Beam-clear flash and +10 Score pop, Debris hit-flash/shake/disintegration and +5 Score pop, and the Ship's pull/stretch/swallow death sequence.
- [x] Specify settings-modal open/close choreography and how every moment exits cleanly.
- [x] Define reduced-motion alternatives for every moment; prefer transform and opacity for motion where possible.
- [x] If the pixelfx evaluation is still in progress, mark its VFX choices pending shortlist without blocking this contract. (It finished; the contract gives a verdict per moment.)

## Comments

**Shipped.** [motion-contract.md](../motion-contract.md), every moment except the Debris hit in the 2D game, and all of them as buttons in [preview.html](../preview.html). Debris hit is a demo only: the 2D game has no Debris. The new-best pop runs on ticket 03's `#bestLine` since the two were merged.

**Also fixed.** Space pressed right after Play started a second Run on top of the first, because the hidden button still had focus.

**Evidence.** Headless Chromium, dev and production builds, at 1280x800, 390x844 and 844x390, normal and reduced motion: styles sampled per frame. At 1280x800: 7 quick restarts, skip by Esc, held keys, resize mid-Run and mid-death, 10 and 11 rapid Settings toggles. Unit tests cover the death order and the Settings timer.
Frame timing at 4x CPU throttle, one Run with 14 Boosts, a Beam clear and a crash, before / after: frames later than 25ms 1 / 0 to 1; compositor dropped frames 3 / 3 to 4 (1280x800). With a `requestAnimationFrame` probe running, dropped frames were 2 to 3 / 15 to 16, nearly all after the last Boost. That is a measurement artefact: a rAF probe plus the vortex `steps(6)` loop makes Chromium log partial DroppedFrames. Without the probe there are 0 drops at game over; no fix needed.

**Changed after review.** Only Esc skips a death: Boost used to, and players still pressing it never saw the pull. Play Again needs a 400ms pause: any key, click or tap that comes sooner after game over or after the last press is ignored and starts the pause again. (First version: only Space and Enter, for a fixed 400ms. Players who kept tapping still restarted by accident.) A failed save now shows the right Score.

**Unproven.** Feel on a real phone, Safari and Firefox, a real weak GPU, and pixelfx `impacts/hit-flash` in a browser.
