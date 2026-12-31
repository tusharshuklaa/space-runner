# 01: Pixel visual foundation and asset pack

**What to build:** A cohesive pixel-art visual system and production-ready asset set for the 3D rewrite, so the Ship, obstacles, environment, and interface read as one crafted arcade game.

**Blocked by:** None (toolchain-bun is complete).

**Status:** resolved

- [x] Define one roughly 6–8 stop palette ramp covering the Ship, Beams, Debris, Black Hole, stars, and HUD, with distinctions that do not rely on hue alone.
- [x] Select one pixel font for HUD and overlays; use tabular or monospaced digits for changing Scores.
- [x] Produce and inventory the Ship with Boost frames, Debris, Beam texture with Gap, Black Hole vortex, starfield treatment, and settings/sound icons, including dimensions and frame counts.
- [x] Verify the asset set reads cohesively at intended game scale and is ready for the 3D rewrite to consume; do not implement the 3D scene.

## Comments

**2026-12-30, implementer**

Shipped: [asset-contract.md](../asset-contract.md) (8-stop ramp, font, asset inventory, contrast), [preview.html](../preview.html), 13 PNGs drawn by `bun run sprites`, and the new look in the 2D game. Old SVGs, `favicon.ico` and Bungee Outline are gone.

Evidence (headless Chromium, 1280x800, 390x844, 844x390, normal and reduced motion):

- Boxes of the Ship hitbox, Beams and Gaps are identical before and after. The drawn Gap edges match the `.hole` box that collision reads.
- The Ship sprite always covers its hitbox. Reduced motion stops the Ship and Black Hole.
- No preload, CSP or missing-file messages on the dev page or a production build.
- Rerunning the generator changes no file. A test checks every sheet's size and colours.

Unproven: colours not tested with colour-blind players; Safari and Firefox not opened; sheets not loaded in three.js. The title underline still animates under reduced motion until ticket 03 replaces the title.
