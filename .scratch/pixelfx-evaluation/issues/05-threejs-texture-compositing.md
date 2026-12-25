# 05: Three.js texture compositing

**What to build:** pixelfx composited onto a three.js scene by using each pixelfx canvas frame as a texture on a sprite or plane inside the scene (nearest-filtered, per the pixel-art direction), proven in a scratch three.js scene — not production code. The 3D spec needs to know this integration shape before it starts, and whether it holds up.

**Blocked by:** 01 — Scratch harness + license check

**Status:** ready-for-agent

- [ ] A scratch three.js scene renders at least one pixelfx effect as a canvas-frame texture on a sprite or plane
- [ ] Textures render pixelated (nearest filtering) consistent with ADR-0002
- [ ] Texture updates stay in sync with the effect animation at the library's simulation rate
- [ ] Clear verdict recorded: in-scene compositing works, works with caveats, or does not work — with evidence
- [ ] No production code changed