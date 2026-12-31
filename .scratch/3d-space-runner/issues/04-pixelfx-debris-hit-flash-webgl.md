# 04: pixelfx Debris hit-flash in WebGL

**What to build:** Upgrade the Debris hit flash to `pixelfx`'s shortlisted `impacts/hit-flash` effect in WebGL with real-browser visual, palette, and frame-budget proof — falling back cleanly to the silhouette flash if browser verification fails.

**Blocked by:** 03: Debris, Fire controls, pooled projectiles, +5 Score, and Fire SFX

**Status:** resolved

- [x] `pixelfx` is added as a dependency and imported strictly per effect (`impacts/hit-flash` only, never the full effect barrel), keeping production bundle growth minimal and preserving the MIT license attribution.
- [x] `impacts/hit-flash` is recolored to the 8-stop pixel palette ramp (including any secondary ramps), renders Debris between its back and front actor layers without the stock dummy, and composites via pooled nearest-filtered `CanvasTexture` sprites with mipmaps off, whole-tick stepping, and a 0.1s accumulator cap.
- [x] Real-browser verification (desktop and throttled mobile widths) proves WebGL texture upload, pixelated readability at game scale, palette match, clean 70ms handoff into the disintegration sprite without freezing the Run, and frame time within budget.
- [x] If browser verification fails on visuals, WebGL upload, or mobile frame cost, the silhouette fallback from Ticket 03 remains active with the exact same motion timeline and the failure evidence is recorded on this ticket.
- [x] Reduced motion skips the animated flash cleanly in line with the motion contract.

## Comments

- Implemented on `feat/3d-space-runner` via commit `365f50c` (merged `046f7f9`). Pinned `pixelfx@github:patch-gg/pixelfx#5294518`; per-effect imports only (`pixelfx/fx/impacts/hit-flash` + `pixelfx/core/fx`), minified delta `+38,601 B` (`+6.5%`).
- `meta.options` keys: `["lines", "palette", "seed", "side"]` (no secondary ramps); composited RGB quantized to exact 8 contract stops.
- Headless Chrome (SwiftShader WebGL2, external requests aborted): `putCalls: 32`, `inkedFrames: 22`, `texSubImage2D: 32`, `nearestSet: 88`, `offPalette: []`, `csp: []`, `exceptions: []`; desktop `1280×720` median `16.7ms` / p95 `33.3ms`, mobile `390×844` @ 4× CPU throttle median `16.7ms` / p95 `16.7ms`.
- Post-review commit `429280d` added verbatim MIT attribution in `dist/assets/THIRD_PARTY_LICENSES.md`, set `renderOrder = 1` (disintegrate `2`), and cleared `scratchCanvas`/`scratchCtx` in `dispose()`.
- Caveat: SwiftShader models CPU throttling, not a physical mid-range mobile GPU. Silhouette fallback (`create-debris-hit-flash.ts`) remains active when reduced motion is enabled or texture/2D canvas is unavailable.
