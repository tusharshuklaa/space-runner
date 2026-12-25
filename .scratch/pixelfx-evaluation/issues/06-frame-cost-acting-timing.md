# 06: Frame cost + acting timing

**What to build:** One reproducible measurement method applied to every kept candidate effect — frame time at the library's 120 Hz simulation rate, on desktop and CPU-throttled mobile, in both canvas-2D and three.js modes — plus wind-up / freeze / recovery timing recorded for hit moments, so the design spec choreographs around real numbers and no effect blows the frame budget unknowingly.

**Blocked by:** 02 — Hit + death effects, palette-recolored (canvas-2D), 03 — Boost + score-pop effects, palette-recolored (canvas-2D), 04 — UI, transitions, and ambience effects (canvas-2D), 05 — Three.js texture compositing

**Status:** ready-for-agent

- [ ] Measurement method documented once and reused unchanged for every effect (same device, same throttle setting, same simulation rate)
- [ ] Per-effect frame time recorded for desktop and CPU-throttled mobile, in canvas-2D and three.js modes where applicable
- [ ] Wind-up / freeze / recovery timing recorded for hit moments, in a form the design spec can choreograph around
- [ ] Frame-cost verdict recorded per effect against the frame budget
- [ ] No production code changed