# License record — ticket 01

Checked against the installed package in `harness/node_modules/pixelfx/`
(`pixelfx@0.3.1`, `github:patch-gg/pixelfx#5294518`), not from memory.

## Code + effects: MIT

- `node_modules/pixelfx/package.json`: `"version": "0.3.1"`,
  `"license": "MIT"`, `"type": "module"`, `engines.node >=18`,
  exports `".": "./src/core/index.js"`, `"./fx/*": "./src/fx/*.js"`.
- `node_modules/pixelfx/LICENSE` (first lines):

  > MIT License
  >
  > Copyright (c) 2026 Patch
  > Copyright (c) 2026 Hugo Duprez

  Standard MIT permission notice; copyright notice must be included in
  all copies/substantial portions.

## Attributions in `NOTICE.md`

- `src/core/sim.js` and effects crediting it adapt Sprite Fusion
  (Hugo Duprez, MIT).
- `src/core/act.js` adapts Hollow Crown (rehan-remade, MIT).
- The harness trial uses neither attribution-sensitive path beyond the
  unmodified `impacts/hit-flash` effect itself.

## Excluded: gallery font — not used

- `node_modules/pixelfx/NOTICE.md`: "The font in `gallery/fonts` is Patch's
  own and is not covered by this repository's MIT license."
- `node_modules/pixelfx/gallery/fonts/NOTICE.md`: "`PatchPixel-Regular.woff2`
  … © 2026 Patch. All rights reserved. It is not covered by this
  repository's MIT license."

  No code file under `harness/` (`create-player.js`, `index.html`, `__tests__/frame.test.ts`)
  references `gallery/`, `PatchPixel`, or any font — verified by grep
  (only the README/license docs mention the exclusion, checked before commit).
