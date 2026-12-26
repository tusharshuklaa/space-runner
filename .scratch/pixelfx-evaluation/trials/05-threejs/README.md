# 05-threejs — pixelfx as a three.js texture (trial)

Scratch only — no production code. One verified non-looping effect,
`impacts/hit-flash` (80x64, 0.5s, 30 fps, no loop), composited onto a
three.js scene as a `THREE.CanvasTexture` on a `THREE.Sprite`.

## Shape

`create-fx-sprite.js` — `createFxSprite(mod, { canvas, ctx, seed, scale })`:

- pixelfx `createFrame`/`createFx` -> `update(1/fps)` -> `draw(back)` ->
  `draw(front)` -> `composite(..., null, 1)` -> `ctx.putImageData` ->
  `texture.needsUpdate = true`.
- Texture: `magFilter`/`minFilter = NearestFilter`, `generateMipmaps = false`
  (ADR-0002 pixelated look).
- Sync: `advance(delta)` accumulates real time and steps only in whole
  `1/meta.fps` ticks. `createFx.update` substeps the simulation at 120 Hz
  internally (`node_modules/pixelfx/src/core/fx.js`), so the texture is
  re-uploaded exactly when a new effect frame exists.
- Sprite, not Plane+MeshBasicMaterial: camera-facing billboard, no geometry,
  facing math, or lighting; effect frames are transparent overlays.

## Install / run

```sh
cd .scratch/pixelfx-evaluation/trials/05-threejs
bun add github:patch-gg/pixelfx three   # or: bun install
bun test                                # headless, no WebGL
bunx serve .                            # index.html — needs a browser
```

## Proof limits

`bun test` uses the real `three` (r188) and real `pixelfx`, but no WebGL:
`CanvasTexture`/`Sprite`/`Scene` construction, filter settings, and the
step/`needsUpdate` (texture `version`) logic are exercised against a stub
canvas/`putImageData` recorder. Actual GPU upload/render and in-browser
frame sync were **not** run — no browser/WebGL in this environment.
Verdict + evidence: `../evidence/05-threejs/`.
