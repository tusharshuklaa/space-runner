# 08: Evaluation document + go/no-go

**What to build:** The evaluation document, committed under this spec's folder, synthesizing every trial into a single decision: go or no-go on pixelfx for Space Runner, a shortlist mapping effects to game moments, and the vendor-vs-depend recommendation — so the design and 3D specs pick VFX with evidence instead of guesses. No production code changes.

**Blocked by:** 02 — Hit + death effects, palette-recolored (canvas-2D), 03 — Boost + score-pop effects, palette-recolored (canvas-2D), 04 — UI, transitions, and ambience effects (canvas-2D), 05 — Three.js texture compositing, 06 — Frame cost + acting timing, 07 — Sprite-sheet fallback + vendor-vs-depend

**Status:** resolved

- [x] Go / no-go decision recorded with evidence from the trials
- [x] Shortlist table present: effect → game moment → integration shape → frame cost
- [x] Vendor-vs-depend recommendation present
- [x] Palette recolor and acting timing (wind-up / freeze / recovery) findings included for the design spec
- [x] Fallback decision present if three.js compositing is a no-go
- [x] No production code changed

## Comments

- Decision: conditional go for 14 kept effects (3 from 02 + 5 from 03 + 6 from 04); browser/WebGL/mobile proof still owed. Vendor-vs-depend: depend, per-effect only, never `pixelfx/fx/index.js` (vendoring saves 0 B minified). Fallback: sprite-sheet overlays first, hand-rolled second.
- Written: `.scratch/pixelfx-evaluation/evaluation.md` (11 headings, 45 table rows incl. shortlist, rejected, acting, palettes, evidence).
- Verified: `node .scratch/pixelfx-evaluation/check-evaluation.mjs` → PASS (headings, 14 kept + 8 rejected, 06/07 numbers, palettes, acting, fallback, license, risks). `git status` shows only `evaluation.md`, `check-evaluation.mjs`, and this ticket file; no `src/`, root config, `harness/`, `trials/`, or other `evidence/` changes.
- Caveats carried: all trials headless, mobile values are proxies (desktop median × 4, never a measurement), three differing trial-only palettes reconciled explicitly, `pipeColorPalette` has 9 hexes (not 8).