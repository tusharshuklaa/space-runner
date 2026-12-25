# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: casual players on desktop and mobile looking for quick, repeatable arcade runs.

## Product Purpose

Space Runner is a Flappy-Bird-inspired endless space runner built for tighter skill-chasing play—instant single-input runs centered on personal bests and rising challenge/progression, with room for future gameplay twists and enhancements.

## Positioning

Carries forward only the core essence of the original game (a Flappy-Bird-like runner in space) while evolving beyond a static remake toward tighter skill progression, rising challenge, planned richer 3D presentation (`three.js`), and optional cloud-saved profiles and scores without forcing signup.

## Operating Context

Played directly in desktop and mobile web browsers in short arcade sessions. Expected traffic is low. Today, scores and music preferences live locally in browser `localStorage` (`tsSRLB`, `tsSRMP`); future iterations add optional sign-in backed by a free-tier service to persist user profiles and scores.

## Capabilities and Constraints

Existing v1.2 baseline (in repo today):
- TypeScript + Webpack 4 static bundle (`src/scripts/`, `dist/`) served from `index.html`.
- DOM/CSS gameplay with a starry `<canvas>` backdrop, two scrolling obstacle beams with randomized 25% vertical gaps, `10` points per cleared obstacle, and top-5 local leaderboard (`tsSRLB`).
- Single-input controls: click anywhere, `Space`, `ArrowUp`, or `w`.
- Music (`bgMusic.ogg`) and hit SFX (`hit.mp3`) with persisted mute preference (`tsSRMP`), plus a settings/how-to-play/author-credits modal.
- Known baseline gaps: `webpack.config.js` / `webpack.config.prod.js` reference `./src/scripts/App.ts` while the file is `src/scripts/app.ts`; `readme.md` still notes desktop-only support despite `max-width: 767px` CSS rules; `index.html` locks viewport zoom (`user-scalable=0`).

Confirmed constraints and direction:
- Guests must always be able to play immediately with local scores; sign-in is strictly optional.
- Backend and database for optional user profiles and scores must stay zero-cost / free-tier (freemium OK given low traffic).
- Planned future shift to `three.js` for UI and game experience.
- Only the core Flappy-Bird-in-space essence must carry forward from v1.2; code, UI, and assets may be replaced or improved.
- License: MIT (matches `readme.md` and `LICENSE.md`; `package.json` currently lists `ISC` and should be aligned).
- Frontend hosting: open / flexible (currently GitHub Pages per `readme.md`).

Explicitly undecided:
- Free-tier backend, database, and auth provider/architecture.
- Whether signed-in persistence includes a global leaderboard, cross-device personal bests only, or both.
- Privacy/data-collection policy update once optional accounts ship (`readme.md` currently claims zero user data collection).
- Specific progression mechanics, difficulty curve, and gameplay twists beyond the Flappy-Bird-in-space core.
- Scope and timing of the `three.js` migration.
- Target frontend deployment host beyond keeping options flexible.

## Brand Commitments

- Name: `Space Runner`
- Author attribution: Tushar Shukla (links in `index.html` and `readme.md`).
- No binding visual system, palette, typography, or asset set carries forward; existing UFO, audio, and font assets may be improved or replaced.

## Evidence on Hand

- Playable v1.2 source and built bundle: `index.html`, `src/scripts/*.ts`, `dist/styles/essential.css`, `dist/styles/style.css`, `dist/game.js`.
- Existing media/font assets under `dist/assets/` (`images/ufo.svg`, `images/cog.svg`, `images/flag.svg`, `images/sound.svg`, `images/mute.svg`, `images/favicon.ico`, `audio/bgMusic.ogg`, `audio/hit.mp3`, `fonts/BungeeOutline-Regular.ttf`, `fonts/PressStart2P-Regular.ttf`).
- Project docs: `readme.md`, `LICENSE.md`, `AGENTS.md`.
- Absences (do not fabricate): no backend/auth code, no `three.js` setup, no `DESIGN.md` or brand guidelines, no mobile/tablet playtest findings, no player metrics or testimonials, and no documented redistribution license for `dist/assets/audio/bgMusic.ogg` beyond README credit (`Jarico - Island`).

## Product Principles

1. Instant guest play first — zero friction to start a run; sign-in stays strictly optional.
2. Skill-chasing progression — reward mastery with rising challenge and meaningful personal bests.
3. Desktop and mobile parity — single-input play feels responsive across keyboard, pointer, and touch.
4. Zero-cost backend sustainability — keep profile and score persistence inside free tiers suited for low traffic.
5. Core essence over legacy baggage — preserve the Flappy-Bird-in-space core; refactor UI, assets, and stack freely.

## Accessibility & Inclusion

- Confirmed: keyboard + touch/pointer parity with single-input mobile play.
- Open / not yet decided: formal WCAG target, reduced-motion handling (no `prefers-reduced-motion` rules exist today), contrast/color-blind safety for obstacles and HUD, and removing the pinch-zoom lock (`user-scalable=0`) in `index.html`.
