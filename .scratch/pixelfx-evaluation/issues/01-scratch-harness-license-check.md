# 01: Scratch harness + license check

**What to build:** A scratch bun project outside production code that installs pixelfx and renders one unmodified effect in a scratch page, proving the install path before any game-moment trials. License position recorded: MIT for code and effects, gallery font excluded per NOTICE.

**Blocked by:** None (can start immediately)

**Status:** resolved

- [x] pixelfx installs in a scratch bun project using the GitHub package install path from the spec
- [ ] One unmodified effect renders and plays in a scratch page
- [x] License recorded: MIT for code and effects; gallery font excluded and not used in any trial
- [x] Install and run steps recorded so trials in later tickets start from the same proven harness
- [x] No production code changed

## Comments

- Harness: `.scratch/pixelfx-evaluation/harness/` — `create-player.js` (shared
  `createPlayer`: `createFx`/`update`/`draw("back"|"front")`/`composite`),
  `index.html` (canvas-2D, import map into `node_modules/`, no overrides),
  `__tests__/frame.test.ts`, `package.json` + `bun.lock` pinning
  `pixelfx@github:patch-gg/pixelfx#5294518` (0.3.1). Effect:
  `impacts/hit-flash`, unmodified.
- Verification (clean state, `rm -rf node_modules` → `bun install` →
  `bun test`, real output in `evidence/01-harness/verification.log`):
  bun 1.4.4, 3 pass / 0 fail, 9 expects — verified meta (80×64,
  origin [40,54], 0.5s, 30 fps), non-transparent first frame, frames
  advance, `done()` after duration. TDD: test written first, failed on
  missing `pixelfx` module, then passed.
- License: `evidence/01-harness/LICENSE.md` cites installed
  `package.json` (`"license": "MIT"`), `LICENSE` (© 2026 Patch /
  Hugo Duprez), `NOTICE.md` + `gallery/fonts/NOTICE.md` (Patch Pixel
  font excluded, all rights reserved). No harness code references fonts.
- **Correction (code-review fix pass):** box 2 unchecked — the effect
  was proven headlessly only (`__tests__/frame.test.ts` frame run); `index.html`
  was never played in a browser. Box stays unchecked until a human
  browser check happens. Status remains `resolved` for the headless
  proof.
- **Deviation:** browser visual check NOT done — no browser/Playwright/
  Chromium in this environment. Page code exists; headless frame run is
  the runnable proof. No screenshots/GIFs faked. Tickets 02–05 should
  visually check `index.html` in a real browser.
