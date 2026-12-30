# 03: Pixel HUD and overlay designs

**What to build:** A consistent, legible visual contract for the start, game-over, settings, and leaderboard screens, ready for the 3D rewrite to implement.

**Blocked by:** 01: Pixel visual foundation and asset pack.

**Status:** resolved

- [x] Define start-screen title and control legend with placeholders for the 3D Boost/Fire mapping.
- [x] Define game-over content for Score, Personal Best, and leaderboard top list; define leaderboard Score/date presentation.
- [x] Define settings content for music toggle, local-score reset, and reserved sign-in slot.
- [x] Specify small-screen layouts and touch targets of at least 44px; define visible keyboard focus for every button and leave pinch-zoom enabled.
- [x] Verify color and labels distinguish Beams, Debris, and HUD without relying on hue alone; stress-check long Score/date text, empty leaderboard, music off, and reduced motion without overlap or truncation.

## Comments

- Shipped in the 2D game: HUD, start and game-over overlays, Settings, boards as grids, one focus ring, no zoom lock. Written up for 3D in [overlay-contract.md](../overlay-contract.md). The Fire row is contract only.
- Evidence: scripted checks in headless Chromium at seven sizes, results in the contract's Contrast and Worst cases tables. Debris is not in the 2D game, so its distinction rests on the asset contract.
- Unproven: real phones, Safari, Firefox, screen readers, colour-blind players. Accepted limit: text-only 200% outgrows the fixed 80px HUD (page zoom is fine).
- Left as is: Reset Scores deletes at once, with no confirmation or undo.
- Changed after review: the HUD's `BEST` is read out as "Best", since it is this device's best and a Personal Best can be higher. Settings open or closed is read from the gear's `aria-expanded` only.
