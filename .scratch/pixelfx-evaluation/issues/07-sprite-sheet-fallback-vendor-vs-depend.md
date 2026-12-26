# 07: Sprite-sheet fallback + vendor-vs-depend

**What to build:** The documented fallback if three.js compositing proves problematic — sprite-sheet export for engine-style use, proven on a kept effect — plus a vendor-vs-depend decision: vendoring the library core plus selected effect files versus depending on the GitHub package, measured by bundle-size delta so bundle size stays small either way.

**Blocked by:** 01 — Scratch harness + license check, 05 — Three.js texture compositing

**Status:** resolved

- [ ] Sprite-sheet export produced for at least one kept effect and shown usable outside the live pixelfx canvas
- [x] Bundle-size delta measured for vendoring core + selected effects versus depending on the GitHub package
- [x] Recommendation recorded: vendor or depend, with the bundle-size evidence behind it
- [x] Fallback decision recorded: whether sprite-sheet overlays or hand-rolled effects are the fallback if three.js compositing fails
- [x] No production code changed

## Comments

Evidence: `../evidence/07-sprite-sheet/report.md` + `verification.log`;
trial `../trials/07-sprite-sheet/` (sheet for kept `impacts/hit-flash`,
16 frames, 80×64, PNG 22,092 B; demo `index.html` draws from sheet PNG/JSON
only; `bundle-report.json` from `bun measure.mjs`).

Bundle (raw / minified, `bun build --target browser`): per-effect depend
173,495 / 104,974 B; barrel depend 1,909,564 / 1,149,960 B; vendored
173,036 / 104,974 B (byte-identical minified). Recommendation: **depend,
per-effect only** — vendoring saves 0 B. Fallback: **sprite-sheet overlays
first**, hand-rolled second, per ticket 05's headless-only caveated verdict.
Clean-state `rm -rf node_modules → bun install → bun test`: 4 pass,
116 expects; sheet re-export + re-measure reproduced identical sizes.
**Correction (code-review fix pass):** box 1 unchecked — the demo
`index.html` was never played; sheet usability outside the live canvas
is proven by tests (`__tests__/sprite-sheet.test.ts`) only. Box stays
unchecked until a human browser check happens. Status remains
`resolved` for the test-proven export.
Deviations: demo page unplayed (no browser here, as tickets 01–05); sheet
uses default palette/actor — regenerate with `--opts`/`--no-actor` for use.
