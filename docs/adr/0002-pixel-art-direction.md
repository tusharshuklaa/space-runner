# Adopt a pixel-art direction

Space Runner's revamp needs a unified, appealing visual identity that the 3D (three.js) rewrite can build on, and the candidate VFX library pixelfx (244 pixel-art effects, MIT) only fits a pixel aesthetic. We chose pixel-art retro: pixel sprites and textures, one retro palette ramp, a pixel font, and pixelfx effects recolored to the palette for hit/death/boost/score moments; three.js scenes render with nearest-filtered (pixelated) textures.

## Considered Options

- **Stylized neon/vector 3D** — keeps the smooth SVG look, but leaves pixelfx without a job and demands more shader work.
- **Polish the current aesthetic** — dated and inconsistent; PRODUCT.md already commits to evolving beyond the v1.2 look.

## Consequences

- The existing SVG UFO sprite and BungeeOutline font are expected to be replaced; all new art is produced as pixel art.
- Every pixelfx effect used is palette-recolored to the game's ramp before shipping.
- Beams glow, but in pixel art: hard-stepped halo, flowing energy and star specks on the logical-pixel grid, never a smooth neon blur. They vary between the ramp's blue and three Beam-only hues of equal luminance (cyan, violet, magenta).
- Resolved 2026-12-30: the SVG UFO and BungeeOutline are replaced, and bgMusic.ogg is now a CC0 track (sources in [LICENSES.md](../../dist/assets/audio/LICENSES.md)).
