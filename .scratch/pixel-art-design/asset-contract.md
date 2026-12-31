# Pixel asset contract

What the 3D spec consumes: palette, font, sprite sheets, and how to tell objects apart.
Sibling contracts: [motion-contract.md](motion-contract.md) (ticket 02) and [overlay-contract.md](overlay-contract.md) (ticket 03).
See everything animated: open [preview.html](preview.html) in a browser.

Sources of truth: colours and sizes are CSS custom properties in [essential.css](../../dist/styles/essential.css); sheets are drawn by [generate-sprites.ts](../../scripts/generate-sprites.ts), which reads the ramp from that CSS. After changing either, run `bun run sprites`. `bun test` checks sheet dimensions and colours.

## Palette

Eight stops, dark to bright. Relative luminance rises at every stop in normal vision and in simulated deuteranopia, protanopia and tritanopia.

| # | Token | Hex | Luminance | Role |
|---|---|---|---|---|
| 0 | `--c-void` | `#07060f` | 0.0021 | Background, sprite outline, label on bright buttons |
| 1 | `--c-hole` | `#1a1238` | 0.0094 | Black Hole body, overlay panel fill |
| 2 | `--c-panel` | `#32246a` | 0.0298 | Settings fill, secondary button, dim stars, Beam dark rows |
| 3 | `--c-danger` | `#b04858` | 0.1457 | Event Horizon rim, destructive button fill, Debris shade |
| 4 | `--c-beam` | `#2f86c9` | 0.2187 | Beam, panel and input borders, Ship canopy |
| 5 | `--c-debris` | `#ffa765` | 0.4984 | Debris, "+5", Ship shade, button lip |
| 6 | `--c-ship` | `#ffe684` | 0.7952 | Ship hull, numbers, "+10", primary button, focus ring |
| 7 | `--c-text` | `#fff8e8` | 0.9422 | Text, Gap lips, highlights, hit flash |

Beam-only hues, drawn in the Beam shader and not part of the ramp: cyan `#1a8c98` (0.212), violet `#9a68e0` (0.222), magenta `#c850b8` (0.215). Each is at least 5:1 on `void`.

### pixelfx palette order

Pass the ramp as `palette`, in this order. Secondary ramps (`sparks`, `metal`, `split` and so on) need overriding from the same stops.

```js
["#07060f", "#1a1238", "#32246a", "#b04858", "#2f86c9", "#ffa765", "#ffe684", "#fff8e8"]
```

## Font

- **Press Start 2P** (`--font-pixel`) for labels and numbers. Every ASCII glyph is 1em wide, so digits are monospaced and a changing Score never shifts layout.
- **System monospace** (`--font-body`), 16px / 24px, for sentences, form labels, inputs and status text.
- Pixel-font sizes: `--t-s` 16/24, `--t-m` 24/32, `--t-l` 32/40, `--t-xl` 48/48. Multiples of 8px only, never below 16px. No bold, italic or letter-spacing. Use as `font: var(--t-m) var(--font-pixel)`.
- It has `★ ▲ ↑ → × ©`; it lacks `►`.
- Spacing: `--s-1` 8px, `--s-2` 16px, `--s-3` 24px.

## Assets

All in `dist/assets/images/`. Horizontal strips, first frame left, transparent background, ramp colours only, no antialiasing.
Scale: one logical pixel is `--px` = `round(up, 5vh / 16, 1px)`: 2px at 390 high, 3px at 800 and 844, 4px at 1080.

| Asset | File | Logical px | Frames | Timing | Origin | Use in 3D |
|---|---|---|---|---|---|---|
| Ship | `ship.png` | 16x16 | 3: idle A, idle B, hit | Idle 2 x 250ms loop; hit held 70ms | Centre, on the hitbox centre | Camera-facing sprite |
| Thruster puff | `thruster-puff.png` | 16x16 | 3 | 60ms each, once | Top centre, at the hull underside | Sprite, child of the Ship |
| Debris | `debris.png` | 16x16 | 4, quarter turns | 125ms each, loop | Centre | Camera-facing sprite |
| Heavy | `debris-heavy.png` | 16x16 | 4, damage taken | Changes per hit, no loop | Centre | Camera-facing sprite |
| Drifter | `debris-drifter.png` | 16x16 | 4, eye blink | 125ms each, loop | Centre | Camera-facing sprite |
| Debris disintegrate | `debris-disintegrate.png` | 32x32 | 6 | 50ms each, once | Centre, on the Debris centre | Sprite; replaces Debris on hit |
| Beam tile | `beam-tile.png` | 8x8 | 1 | none | Top left, repeats both ways | Unused: Beams are drawn by a shader |
| Gap cap | `gap-cap.png` | 8x4 | 1 | none | Lip side faces the Gap; flip for the other side; repeats sideways | Unused, as above |
| Black Hole vortex | `black-hole-vortex.png` | 64x32 | 6 | 125ms each, loop | Centre | Camera-facing sprite, in front of the Beams |
| Event Horizon rim | `event-horizon-rim.png` | 8x2 | 1 | none | Bottom left, repeats sideways | Unused: the line was removed |
| Icons | `settings.png`, `close.png`, `sound-on.png`, `mute.png` | 16x16 | 1 | none | Centre | DOM overlay, shown at 2x (32px) in a 48px button |
| Favicon | `favicon.png` | 16x16 Ship at 8x (128x128) | 1 | none | Centre | n/a |

- **Texture settings:** `magFilter` and `minFilter` = `NearestFilter`, `generateMipmaps = false`, colour space sRGB. Step frames with `repeat.x = 1 / frames`, `offset.x = frame / frames`.
- **One-shots** end blank: hide the sprite after the last frame.
- **Reduced motion:** Ship, Debris and vortex hold frame 0.
- **Beam edges:** solid core 1.2 units wide with a stepped halo outside it, and a two-pixel `text` lip at every Gap and Breach edge.
- **Starfield** is drawn in code, not a file: 1x1 logical-pixel dots on whole pixels, one per 650 logical px², 70% `panel`, 24% `beam`, 6% `text`. Static, no blur, no parallax. See [add-stars.ts](../../src/scripts/add-stars.ts).
- **Not in the 2D game:** Debris and Debris disintegrate are assets only. Thruster puff and the Ship hit frame are placed by ticket 02.

## Telling objects apart without hue

Ship against Debris is the weakest luminance step, so shape and texture must carry it.

| Object | Shape | Texture | Luminance |
|---|---|---|---|
| Beam | Straight, runs off both screen edges, fixed width | Bright core, flowing streaks, stepped halo, bright lip at the Gap | Mid; the core and lip are the brightest stops |
| Debris | Round, irregular, taller than the Ship | Chunky craters, tumbling | High, with dark spots |
| Ship | Wide flat saucer with a dome, fixed at left | Smooth hull, 4 lights | Brightest object, dark dome |
| HUD | Glyphs in their own 80px bar | None | Brightest; never in the Corridor, score pops excepted |

## Contrast and colour vision

WCAG 2.x ratios. Simulations use the Machado 2009 matrices at full severity in linear RGB; WCAG itself only requires the Normal column.

| Pair | Need | Normal | Deuteranopia | Protanopia | Tritanopia |
|---|---|---|---|---|---|
| text / void | 4.5 | 19.04 | 19.12 | 18.80 | 18.82 |
| text / hole | 4.5 | 16.71 | 16.92 | 16.36 | 16.29 |
| text / panel | 4.5 | 12.43 | 12.50 | 11.72 | 11.92 |
| text / danger | 4.5 | 5.07 | 4.56 | 6.14 | 5.01 |
| ship / void | 4.5 | 16.22 | 16.67 | 15.50 | 15.43 |
| ship / hole | 4.5 | 14.23 | 14.75 | 13.49 | 13.36 |
| ship / panel | 4.5 | 10.59 | 10.90 | 9.66 | 9.77 |
| debris / void | 4.5 | 10.53 | 11.37 | 9.18 | 9.59 |
| debris / hole | 4.5 | 9.24 | 10.06 | 7.98 | 8.31 |
| beam / void | 4.5 | 5.16 | 4.77 | 5.78 | 5.62 |
| beam / hole (border) | 3 | 4.53 | 4.22 | 5.03 | 4.87 |
| beam / panel (border) | 3 | 3.37 | 3.11 | 3.60 | 3.56 |
| danger / void (rim) | 3 | 3.76 | 4.19 | 3.06 | 3.75 |
| debris / beam | info | 2.04 | 2.39 | 1.59 | 1.71 |
| ship / debris | info | 1.54 | 1.47 | 1.69 | 1.61 |
| ship / beam | info | 3.15 | 3.50 | 2.68 | 2.75 |
| hole / void | info | 1.14 | 1.13 | 1.15 | 1.16 |

Do not use `danger` as text colour, `text` on `beam` (3.69), or `hole` or `panel` as the only edge of anything meaningful.

Not tested with colour-blind players.
