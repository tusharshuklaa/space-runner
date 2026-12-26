# pixelfx trial 04 — UI, transitions, ambience (canvas-2D)

Scratch only — no production code. Eight candidates recolored via the
primary `palette` option to a trial ramp (`trial-ramp.js`); the repo defines
no pixel palette ramp (ADR-0002 mandates one, names no colors), so the
ramp is a trial decision recorded in `evidence/04-ui-transitions/`.

## Install / run

```sh
cd .scratch/pixelfx-evaluation/trials/04-ui-transitions
bun install   # pixelfx github:patch-gg/pixelfx, pinned in bun.lock
bun test      # headless: real createFx/draw/composite, full duration at 120 Hz
```

No browser, Playwright, Chromium, or `node:canvas` exists in this
environment, so there are no screenshots/GIFs. "Visually checked at game
scale" here means headless pixel analysis (opaque coverage, distinct
colors, exact ramp hits) plus the meta table — see evidence. `index.html`
is the unplayed-in-browser page for a human browser check:

```sh
bunx serve .   # any static server rooted at this directory
```

## Files

- `trial-ramp.js` — `TRIAL_RAMP` (8 steps).
- `create-trial-player.js` — `createTrialPlayer(mod, { seed, palette })`: same
  `createFrame`/`clearFrame`/`draw("back")`/`draw("front")`/`composite`
  calls as the ticket-01 harness, plus palette.
- `index.html` — selector for all 8 effects, 2× pixelated display.
- `__tests__/ui-transitions.test.ts` — meta table, full-duration 120 Hz
  runs, palette-applied pixel evidence, loop vs one-shot completion.
