# 07: Sprite-sheet fallback + vendor-vs-depend

**What to build:** The documented fallback if three.js compositing proves problematic — sprite-sheet export for engine-style use, proven on a kept effect — plus a vendor-vs-depend decision: vendoring the library core plus selected effect files versus depending on the GitHub package, measured by bundle-size delta so bundle size stays small either way.

**Blocked by:** 01 — Scratch harness + license check, 05 — Three.js texture compositing

**Status:** ready-for-agent

- [ ] Sprite-sheet export produced for at least one kept effect and shown usable outside the live pixelfx canvas
- [ ] Bundle-size delta measured for vendoring core + selected effects versus depending on the GitHub package
- [ ] Recommendation recorded: vendor or depend, with the bundle-size evidence behind it
- [ ] Fallback decision recorded: whether sprite-sheet overlays or hand-rolled effects are the fallback if three.js compositing fails
- [ ] No production code changed