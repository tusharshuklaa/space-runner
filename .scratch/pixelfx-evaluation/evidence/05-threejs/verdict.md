# Verdict — 05: three.js texture compositing

**Verdict: works with caveats.**

## What was proven (headless, real `three@0.188.0` + `pixelfx#5294518`, no WebGL)

- `THREE.CanvasTexture` + `THREE.Sprite`/`SpriteMaterial`/`Scene` construct
  without a WebGL context (bun probe + 6 `bun test` tests, 35 assertions).
  In `__tests__/fx-sprite.test.ts`:
  - texture bound to the given canvas; `magFilter`/`minFilter =
    THREE.NearestFilter`, `generateMipmaps = false` (ADR-0002 pixelated
    look), default `flipY = true` (correct for canvas row-0-top upload);
    sprite uses the texture, `transparent: true`, scale = pixel size x 4.
  - `advance(1/30)` performs exactly one pixelfx step (`fx.t` advances
    1/30), pushes one `putImageData` frame with non-transparent pixels, and
    bumps the texture `version` via `texture.needsUpdate = true`
    (in r188 `needsUpdate` is setter-only — the getter reads `undefined`;
    the version bump is the observable upload flag).
  - Sub-tick deltas accumulate and do nothing (no frame, no version bump);
    `advance(0.1)` catches up in exactly 3 whole 1/fps steps; `done()`
    after the 0.5s duration and `restart()` replays from `t = 0`.
  - Sync rate: `advance()` steps only on whole `1/meta.fps` (30 fps) ticks,
    and pixelfx `createFx.update` internally substeps simulated effects at
    120 Hz (`src/core/fx.js:66-68`, verified in installed package). The
    texture is re-uploaded exactly when a new effect frame exists.
- Scratch browser page exists at `trials/05-threejs/index.html`:
  `WebGLRenderer` + `Scene` + `PerspectiveCamera` + the shared
  `create-fx-sprite.js`, rendering `impacts/hit-flash` (80x64, 0.5s, non-looping)
  on a Sprite, replay button, `requestAnimationFrame` loop.
- No production code changed: only `trials/05-threejs/`, this evidence
  folder, and the ticket file.

## What was NOT proven

- No actual WebGL upload or render happened. No browser, Chromium,
  Playwright, or `node:canvas` exists in this environment
  (exploration-verified; bun has no `ImageData`/`document`).
- Frame sync in a real browser was not observed: whether `putImageData` +
  `needsUpdate` keeps pace at 60/120 Hz display rates, GPU upload cost, and
  the pixelated look on screen are unmeasured/unseen. `index.html` is
  unplayed code.
- The `putImageData` target in tests is a stub recorder; real canvas
  rasterization was not exercised.
- Only one effect (`impacts/hit-flash`, `create`-kind, no actor dummy)
  was trialled. Actor-drawing effects (`meta.actor: 2`) and looping
  effects were not compositing-tested.

## Caveats for the 3D spec

- Nearest filtering is set explicitly; three.js defaults are linear +
  mipmaps, and non-power-of-two effect sizes (80x64 is POT; many effects
  are not) would break linear-mipmap sampling anyway.
- Keep the accumulator's 0.1s cap (or equivalent) or a hitch will try to
  catch up with many `needsUpdate` uploads in one frame.
- `needsUpdate` is a setter in three r188 — do not read it back as a
  boolean; check `texture.version` if you need to observe uploads.
- pixelfx ships no three.js example; the `CanvasTexture` path here is
  derived, not upstream-tested. Fallback if browser proof fails:
  sprite-sheet overlays (`tools/render.mjs --sheet`, verified in ticket 01
  exploration).
