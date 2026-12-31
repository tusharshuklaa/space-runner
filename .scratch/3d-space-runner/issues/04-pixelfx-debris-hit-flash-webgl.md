# 04: pixelfx Debris hit-flash in WebGL

**What to build:** Upgrade the Debris hit flash to `pixelfx`'s shortlisted `impacts/hit-flash` effect in WebGL with real-browser visual, palette, and frame-budget proof — falling back cleanly to the silhouette flash if browser verification fails.

**Blocked by:** 03: Debris, Fire controls, pooled projectiles, +5 Score, and Fire SFX

**Status:** ready-for-agent

- [ ] `pixelfx` is added as a dependency and imported strictly per effect (`impacts/hit-flash` only, never the full effect barrel), keeping production bundle growth minimal and preserving the MIT license attribution.
- [ ] `impacts/hit-flash` is recolored to the 8-stop pixel palette ramp (including any secondary ramps), renders Debris between its back and front actor layers without the stock dummy, and composites via pooled nearest-filtered `CanvasTexture` sprites with mipmaps off, whole-tick stepping, and a 0.1s accumulator cap.
- [ ] Real-browser verification (desktop and throttled mobile widths) proves WebGL texture upload, pixelated readability at game scale, palette match, clean 70ms handoff into the disintegration sprite without freezing the Run, and frame time within budget.
- [ ] If browser verification fails on visuals, WebGL upload, or mobile frame cost, the silhouette fallback from Ticket 03 remains active with the exact same motion timeline and the failure evidence is recorded on this ticket.
- [ ] Reduced motion skips the animated flash cleanly in line with the motion contract.
