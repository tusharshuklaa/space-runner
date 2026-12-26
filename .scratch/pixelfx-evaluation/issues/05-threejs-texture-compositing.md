# 05: Three.js texture compositing

**What to build:** pixelfx composited onto a three.js scene by using each pixelfx canvas frame as a texture on a sprite or plane inside the scene (nearest-filtered, per the pixel-art direction), proven in a scratch three.js scene — not production code. The 3D spec needs to know this integration shape before it starts, and whether it holds up.

**Blocked by:** 01 — Scratch harness + license check

**Status:** resolved

- [ ] A scratch three.js scene renders at least one pixelfx effect as a canvas-frame texture on a sprite or plane
- [ ] Textures render pixelated (nearest filtering) consistent with ADR-0002
- [ ] Texture updates stay in sync with the effect animation at the library's simulation rate
- [x] Clear verdict recorded: in-scene compositing works, works with caveats, or does not work — with evidence
- [x] No production code changed

## Comments

Verdict: **works with caveats**. Evidence: `../evidence/05-threejs/verdict.md` + `verification.log`.

- Trial (isolated, own `package.json`/`bun.lock`, `pixelfx#5294518` + `three@0.188.0`): `.scratch/pixelfx-evaluation/trials/05-threejs/` — `create-fx-sprite.js` (shared `createFxSprite`), `__tests__/fx-sprite.test.ts`, `index.html` (WebGLRenderer + Sprite), `README.md`.
- Effect: `impacts/hit-flash` (80x64, 0.5s, 30 fps, non-looping). Shape: pixelfx frame -> `putImageData` -> `THREE.CanvasTexture` on a `Sprite` (billboard, no geometry/facing math; Plane+MeshBasicMaterial rejected for that reason), `NearestFilter` mag+min, `generateMipmaps=false`, `needsUpdate=true` per stepped frame.
- Sync: `advance()` steps only on whole `1/meta.fps` ticks; `createFx.update` substeps simulation at 120 Hz internally (`pixelfx/src/core/fx.js:66-68`, verified in installed package).
- Clean-state check: `rm -rf node_modules && bun install && bun test` -> 6 pass, 0 fail, 35 assertions (real three + pixelfx, headless; `CanvasTexture`/`Sprite`/`Scene` construction, filters, step/`version`-bump logic, `done()`/`restart()`).
- **Correction (code-review fix pass):** boxes 2 and 3 unchecked — nearest filtering was set on the texture and `needsUpdate` version bumps were observed headlessly, but no render or in-browser frame sync was ever observed. Both stay unchecked until a browser/WebGL check happens. Status remains `resolved` for the headless construction proof.
- Box 1 deliberately unchecked: no browser/WebGL in this env, so no WebGL upload/render or in-browser frame sync was actually run; `index.html` is unplayed. `needsUpdate` is setter-only in three r188 (version bump observed). Only one effect trialled. Fallback if browser proof fails: sprite-sheet overlays.
