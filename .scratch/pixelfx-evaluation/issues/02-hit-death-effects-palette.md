# 02: Hit + death effects, palette-recolored (canvas-2D)

**What to build:** Impact and spawn/death candidate effects (hit flash, blunt hit, heavy landing, disintegrate, poof, dissolve burn) recolored to the game's pixel palette ramp per ADR-0002 and run in canvas-2D scratch pages, so Debris hit, crash, and Ship swallowed by the Black Hole have evidence-backed VFX candidates.

**Blocked by:** 01 — Scratch harness + license check

**Status:** resolved

- [x] Each candidate effect runs in a canvas-2D scratch page and is recolored to the ADR-0002 palette ramp
- [ ] Each effect visually checked at game scale: reads clearly, palette recolor holds up
- [x] Each candidate mapped to a game moment: Debris hit, crash, or Ship swallowed at the Event Horizon
- [x] Kept / rejected verdict recorded per effect with a one-line reason
- [x] No production code changed

## Comments

Evidence: `.scratch/pixelfx-evaluation/evidence/02-hit-death/report.md`
+ `verification.log`; trial: `.scratch/pixelfx-evaluation/trials/02-hit-death/`
(`index.html`, `__tests__/hit-death.test.ts`, `stats.mjs`).

- **Deviation (plain):** no browser/Playwright/Chromium exists in this
  environment, so box 2 is **not checked** and no screenshots/GIFs or
  visual claims are made. Substitute: headless pixel analysis (alpha
  coverage, peak, exact trial-hex hits, recolored-vs-default color sets)
  + meta/act timing, and `index.html` for a human browser check. No game
  scale exists in the repo (full-window canvas), so readability is
  size/duration/coverage only.
- **Palette finding:** no defined pixel palette ramp in the repo
  (ADR-0002 mandates one, names no colors). Trial-only 8-step ramp used:
  `#0a0618 #1d1440 #3b2a7a #6b4bd6 #8f6df0 #b08dff #e3c8ff #ffffff`,
  applied via `palette` option, resampled by pixelfx `fit()` to each
  effect's default length (6–8). Ramp is a **decision for the design
  spec**, not a game fact. See evidence for resampled palettes.
- **Verdicts (headless only):** hit-flash — Debris hit — **keep** (0.5s,
  freeze 0.07s; needs Ship mask). blunt-hit — crash/Debris hit —
  **reject** palette-only (0 exact trial hex; `warm`/`dust`/`clod`
  defaults dominate). heavy-landing — crash — **reject** (landing dust
  rings, 1.6s, peak 1676/14080 px). disintegrate — Event Horizon —
  **keep** (3.4s slow swallow; needs Ship mask). poof — Event Horizon —
  **keep** (no actor, 1.6s, strongest recolor). dissolve-burn — Event
  Horizon — **reject** (3.6s, burn semantics clash with Black Hole).
- **Verification (clean state):** `rm -rf trials/02-hit-death/node_modules
  → bun install → bun test` → 29 pass, 0 fail, 118 expect() calls.
  pixelfx#5294518, 120 Hz explicit steps, `createFx`/`draw`/`composite`.
  No production code changed.
