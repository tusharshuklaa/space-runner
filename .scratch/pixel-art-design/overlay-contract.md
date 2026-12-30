# Pixel overlay contract

What the 3D spec reuses for the HUD, start overlay, game-over screen, settings and boards.
Sibling contracts: [asset-contract.md](asset-contract.md) (ticket 01, palette, font, sprites) and [motion-contract.md](motion-contract.md) (ticket 02, every animation).

Sources of truth: tokens in [essential.css](../../dist/styles/essential.css), layout and states in [style.css](../../dist/styles/style.css), markup in [index.html](../../index.html). The overlays are plain DOM above the scene, so 3D keeps them as they are.

## Layout

Grid 8px; gaps 8, 16, 24. Screen padding 16px plus `env(safe-area-inset-*)`.

| Screen | Order, top to bottom |
|---|---|
| HUD, 80px high | Left: `SCORE` over number. Right: `BEST` over number, read out as "Best". 4px `panel` line below. Always on, labels included |
| Start | `SPACE RUNNER` (the `h1`), control legend, Play, This device board if it has rows |
| Game over | `GAME OVER`, Score (48px), one best line, Play Again, sign-in hint row, boards |
| Settings | Scrolling: Profile, How to play, Created by. Fixed bar: Music, Reset Scores |
| Gear | Bottom left, 48px. Same button opens and closes; its icon follows `aria-expanded` |

| | Up to 767px wide | Short (up to 500px high) and 667px or wider | 768px or wider and over 500px high |
|---|---|---|---|
| Start, game over | One column, 358px at most. `.screen` scrolls when it does not fit | Title to hint in a left column (300 to 358px), boards right; only the boards scroll. No boards: centred | Centred, boards side by side, 358px each |
| Gear | Own 72px strip below the content | Own 72px strip on the left | As portrait |
| Settings | Between HUD and gear strip, 16px inset | Full height, right of the gear; covers the HUD | As portrait, 640px at most, centred |
| HUD numbers | 24px (16px under 360px wide) | 24px, or 32px from 768px wide | 32px |
| Title | 24px | 24px | 32px |
| Board rows | 24px | 24px | 32px |

- Short, 400 to 666px wide (a zoomed desktop window): one column with the gear on the left.
- Up to 320px high (a zoomed phone): the whole Settings panel scrolls, bar included.
- While an overlay is up the playfield is at 0.25 opacity. While Settings is up `.screen` is `visibility: hidden`, so nothing behind it can take focus.
- The page is not `viewport-fit=cover`, so phones keep it clear of the notch and the insets are 0. If 3D goes edge to edge, the overlays already add the insets; the Ship, at 5vw, does not.

## Controls

Buttons are at least 48px high, everything else tappable at least 44x44, 8px between targets.

| State | Primary (Play, Google) | Secondary | Danger (Reset, Delete for good) | Text link |
|---|---|---|---|---|
| Default | `ship` fill, `void` label, 4px `debris` lip | `panel` fill, `text` label, 4px `beam` edge | `danger` fill, `text` label | `text`, underlined |
| Hover, mouse only | `text` fill | `beam` fill, `void` label | 4px `text` edge | same |
| Active | 4px down, no lip | 4px down | 4px down | same |
| Focus | 4px `ship` outline, 4px `void` gap | same | same | same, inputs too |
| Disabled | `hole` fill, label at 60%, dashed `panel` edge | same | same | 60%, no underline |

- Edges are drawn as inset shadows, so no state changes a size. `--edge` lets the ring and the edge share `box-shadow`.
- Forced colours drop shadows and fills, so buttons get a real 2px border there (dashed when disabled), and icons keep a dark backing.
- `touch-action: manipulation` on the page: pinch-zoom works, double-tap zoom does not, or quick Boosts would trigger it.
- **Play Again waits for a pause.** It ignores keys, clicks and taps until 400ms have passed since game over and since the last press, so a player still tapping Boost does not restart by accident. It looks the same meanwhile. The hint's Sign in and Dismiss wait too; the gear and Settings do not. Full rule: [motion contract](motion-contract.md#death).

## Content rules

- **Words** follow [GLOSSARY.md](../../GLOSSARY.md). `BEST` is this device's best, not the Personal Best, which can be higher. Only the Profile block shows the real Personal Best, under that name.
- **Best line:** `BEST 12345`, or `NEW BEST` between stars when the Score beats the old best and is above 0. Same height both ways. `#bestLine.isNewBest` marks it, and motion.css pops it. The texts are filled in just before the save, while the old best is still known, so a failed save shows the right Score too.
- **Legend:** a two-column grid, key caps then action. One row today: `SPACE` `↑` `W` `TAP`, `BOOST`.
- **Fire row, 3D only:** a second row in the same grid, its key cap(s) then `FIRE`. Never shown, and no space kept for it, until Fire works.
- **Local board:** rank, Score, date. Scores right-aligned in a 6-digit column, date in the body font in the player's locale. Hidden when empty.
- **Leaderboard:** ranks 1-5 and 6-10 in two columns, one column when the panel is too narrow for 6 digits twice. Scores only: the data holds no name. Loading, empty and error text sit in the list's own cell.
- **Music:** icon and words both change (`MUSIC ON`, `MUSIC OFF`), plus `aria-pressed`. Same width both ways.
- **Reset Scores** clears this device's board at once: no confirmation, no undo.

## Kept space, so late content moves nothing

| Late content | Space kept |
|---|---|
| Leaderboard rows or status | 5 rows (10 when in one column) |
| Sign-in hint | 76px after every Run, 100px under 360px wide |
| Profile status text | 120px, 144px under 360px wide |
| Personal Best in Profile | 24px |

One swap is not reserved: if Settings is already open when a returning Player's session resolves, the sign-in form is replaced by the shorter Player options.

## Sign-in slot

Lives in Settings, first in the scroll area (`#profile`). 3D keeps every id and the logic in [show-profile-panel.ts](../../src/scripts/show-profile-panel.ts).

| State | Shows |
|---|---|
| Guest | Chip, why to sign in, Google, email form, Forgot password |
| Connecting or busy | Same, buttons disabled |
| Player | Chip with email, Personal Best, Sign out, Delete account |
| Unverified Player | Also the notice, "I have verified", Resend email |
| Deleting | Warning, password (not for Google), Delete for good, Cancel |
| Any result or error | `#profileStatus`, below the controls |

## Told apart without hue

- HUD: glyphs in their own bar, never in the Corridor. Beams, Debris and Ship: see the [asset contract](asset-contract.md#telling-objects-apart-without-hue).
- New best: words and stars. Music: icon shape and words. Disabled: dashed edge, no lip. Primary against secondary: filled with a lip against outlined. Danger: named by its label. Rank: a number.

## Contrast

WCAG 2.x, from computed styles in the running page. Lowest value found per group; 4.5 needed.

| Text | On | Ratio |
|---|---|---|
| Reset Scores, Delete for good | `danger` | 5.07 |
| Secondary label, hovered | `beam` | 5.16 |
| Settings text, secondary labels | `panel` | 12.43 |
| Scores in boards | `hole` | 14.23 |
| HUD numbers, final Score; label on Play | `void`; `ship` | 16.22 |
| Ranks, dates, status, key caps, Profile chip | `hole` | 16.71 |
| Titles, best line, HUD labels | `void` | 19.04 |
| Disabled labels (exempt) | `hole`, `panel` | 5.45 or more |

Edges and simulated colour vision: see the [asset contract](asset-contract.md#contrast-and-colour-vision).

## Worst cases

Checked by script in headless Chromium: overlap, clipped text, sideways scroll, target size, focus ring, movement on late content, contrast.
Sizes: 320x568, 390x844, 844x390, 667x375, 768x1024, 1280x800, and 640x400 (1280x800 at 200% zoom).

| Case | Result | Fix |
|---|---|---|
| Score 100000 in HUD, final Score and boards | Two HUD numbers touched at 320px | 16px numbers under 360px wide |
| 7 digits | Fits at 390px; final Score is cut at 320 and 667px | None: 100000 is the ceiling in the rules and in `isScore` |
| Dates in en-US, de-DE, ar-EG, th-TH, fa-IR, ko-KR | Fit; ko-KR wraps to two lines at 320px | Own cell that wraps |
| Corrupt timestamp key | Score showed as `undefined` | Read the value, not the key; "A few days ago!" |
| Timestamp out of range | "Invalid Date" | Same fallback |
| 5 local and 10 global rows | Fit at 390x844; scroll at 320x568 and in landscape | None needed |
| Six digits twice across a narrow Leaderboard | Columns ran into each other | One column in a narrow panel; 2em between columns |
| Empty local board, no Leaderboard | Play stays centred | Empty board hidden |
| Best after Reset Scores | Blank number | Shows 0 |
| New-best pop at 320px | Screen scrolled 20px sideways while it ran | Smaller pop under 360px wide |
| Leaderboard loading, error, empty, then rows | Nothing moves | Shared cell |
| Sign-in hint arriving late | Moved the column, then Play | Full-width row of kept height |
| 64-character email | Wraps | `overflow-wrap` |
| Longest error message | Nothing below moves | Kept height |
| All sign-in buttons disabled | Readable, dashed | None needed |
| Settings over the HUD | Panel covered the Score | Starts below the HUD; hides it on short screens |
| Focus ring in scrollers | Cut at the edge | Scroll padding |
| Music off and on | Buttons moved 8px when side by side | Fixed label width |
| Reduced motion | Nothing runs at rest | None needed |
| 200% zoom of 1280x800 | Clean | Short-screen layout |
| 200% text only | Clean at 1280px after fixes. The 80px HUD is too small for it: its numbers reach 16px into the title at 768px, and a 6-digit Best is cut at 390px | Boards sized in em, hint buttons stack. **Accepted limit:** the HUD stays 80px (`--hud`, same as `headerHeight`) until physics stops using it. Page zoom is fine |
| Forced colours, dark and light | Buttons had no edge, icons vanished on white | Real borders, dark icon backing |
| Notch insets, simulated | Everything clears them | None needed |
| Pinch-zoom | Works; phones could also zoom out past the page to a parked Beam | `body` clips it |
| First paint with stored Scores | Page jumped as they loaded | `blocking="render"` on the script (Chromium and Safari; others still jump once) |
| Narrower than 320px (195px) | Usable, but titles and Scores are cut | None: below the 320px floor |

Not tested: real phones, Safari, Firefox, screen readers, colour-blind players.
