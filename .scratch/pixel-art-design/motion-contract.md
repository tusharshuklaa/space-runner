# Run feedback motion contract

What the 3D spec consumes: when each moment starts, what moves, how it is interrupted, and how it ends.
Sibling contracts: [asset-contract.md](asset-contract.md) (sprites, palette) and [overlay-contract.md](overlay-contract.md) (ticket 03).
Play every moment: open [preview.html](preview.html) in a browser.

Sources of truth in the 2D game: [motion.css](../../dist/styles/motion.css) for what moves, [end-run.ts](../../src/scripts/end-run.ts) for the order of a death, [toggle-settings.ts](../../src/scripts/toggle-settings.ts) for Settings.

## Rules

- **State first.** At 0ms: input stops, the Score is saved, the cloud sync starts. Motion is only a picture of that. If saving fails, game over still comes, with the right Score.
- **Timers and classes end a moment**, never `animationend`. Effects rest invisible, so a lost animation leaves nothing on screen.
- **Only `transform`, `translate`, `scale`, `rotate` and `opacity` move.** None of them changes a hitbox: collision reads the Ship's own box and the Beam's `transform`, and motion touches neither.
- **Retrigger restarts from frame 0.** One element per effect, no queue, no adding up.
- **Units.** `u` is one logical pixel (`--px`). Times are ms from the trigger.
- **Easing.** `ease-out` = `cubic-bezier(.2,.8,.2,1)`. `ease-in` = `cubic-bezier(.6,0,.9,.4)`, sampled in 8 steps for the pull. `steps(n)` is a hard frame step.

## Run moments

| Moment | Trigger | Timeline (ms) | Properties | Easing | Interrupted by | Exit | Reduced motion |
|---|---|---|---|---|---|---|---|
| **Boost** | Each Boost | 0-60 Ship tilts to -12deg; 60-180 back to 0. 0-180 puff, 3 frames x 60, drifting down 4u | Ship `rotate`; puff `translate`, strip `transform` | `ease-out` per leg; drift `steps(4)` | Next Boost restarts both; death cancels | Ship level, puff invisible | No tilt. Puff frame 0, still, 100 |
| **Beam clear** | +10 is awarded, when the Beam has left the screen | 0-120 strip, 5vw wide at the left edge, opacity .5 to 0. 0-480 "+10" rises 24px, solid until 320, then fades | Strip `opacity`; pop `translate`, `opacity` | Strip `steps(3)`, pop `steps(8)` | Next clear restarts (2500 apart); death removes | Both invisible | No strip. "+10" still, 480 |
| **Debris hit** (not in 2D) | Fire destroys Debris | 0-70 Debris is a solid `text` silhouette. 70-190 shake, 1u, vertical, 2 cycles. 70-370 disintegrate, 6 frames x 50. 70-470 "+5" rises 16px, fading for the last third | Shake `translate`; strip `transform`; pop `translate`, `opacity` | Shake hard steps of 30; strip `steps(6)`; pop `steps(8)` | Each hit owns its sprite; the shake restarts | Debris removed. **The Run never freezes** | Flash, then removed. "+5" still, 400. No shake |

## Death

| Moment | Trigger | Timeline (ms) | Properties | Easing | Interrupted by | Exit | Reduced motion |
|---|---|---|---|---|---|---|---|
| **Crash** | Ship hits a Beam or Debris | 0-70 Beams stop, Ship is a solid `text` silhouette. 70-190 Ship and Beams shake, 2u, vertical, 2 cycles | `translate` | Hard steps of 30 | Nothing before 190 | Runs into the pull | Silhouette 70, no shake |
| **Death pull** | Follows a crash | 190-480 Ship's centre goes to the Event Horizon, `scale` 1,1 to .5,1.75. 480-600 swallow: `scale` to 0; Black Hole pulses 1, 1.15, 1 | Ship `translate`, `scale`; Black Hole `scale` | Pull `ease-in` in 8 steps; swallow `steps(3)`; pulse `steps(2)` per half | From 190: Esc jumps to game over. Boost never does | Ship invisible until the next Run | Fade in place, 70-190 |
| **Event Horizon death** | Ship reaches the Event Horizon | 0-160 the same pull and stretch; 160-280 the same swallow and pulse | As above | As above | Same, from 190 | Same | Fade in place, 70-190 |
| **Game over in** | 600 after a crash, 280 at the Event Horizon, 190 with reduced motion, or a skip with Esc | 0-120 overlay fades in and its content rises 8px. New-best line `scale` 1.25 to 1 in 180, once (from 1.1 under 360px wide, where 1.25 would not fit). The playfield drops to 0.25 opacity at 0, in one step | Overlay `opacity`; children `translate`; line `scale` | `steps(3)`, first step already visible; line `steps(3)` | Play Again, after a 400 pause in presses | Overlay at rest, focus on Play Again | Fade only |
| **Run start** | Play or Play Again | Overlay hides in 0, playfield back to full opacity. All effect classes are gone | none | none | n/a | n/a | Same |

- **Only Esc skips a death.** Players keep pressing Boost while the Ship dies, so Boost (keys, click or tap) does nothing until game over.
- **A leftover press never starts a Run.** After game over, Play Again works only once 400 have passed without a press. A press is a Boost key, Enter, or a click or tap anywhere; one that comes too soon does nothing and starts the 400 again. A key held since the Run never starts one. Sign in and Dismiss on the hint wait the same way, and a tap that comes too soon does not take focus from Play Again. Keys, mouse and touch share this rule ([guard-game-over.ts](../../src/scripts/guard-game-over.ts)). The first Play is not guarded. Focus still moves to the button at 0, and the button still moves down when pressed.
- **The HUD keeps the final Score** until the next Run starts. Its Best changes at 0ms, with the save.
- The playfield stays at full opacity through a death: it dims only once the overlay shows.
- The Black Hole vortex keeps turning during a crash: it is what comes for the Ship.
- Largest flash: the Beam-clear strip, 5% of the screen, at most once per 2500. No red flash.

## Settings

| Moment | Trigger | Timeline (ms) | Properties | Easing | Interrupted by | Exit | Reduced motion |
|---|---|---|---|---|---|---|---|
| **Open** | Gear, or Sign in on the hint | 0-180 rises 16px and fades in. Focus moves into the modal at 0, to the Google button if it was the hint and the button is enabled | `translate`, `opacity` | `steps(4)`, first step already visible | Gear or Esc turns it round from where it is | At rest | Fade, 100 |
| **Close** | Gear or Esc | 0-120 sinks 8px and fades out. Focus returns to the gear at 0. `hidden` at 120 | `translate`, `opacity` | `steps(3)` | Reopening cancels the hide | `display: none` | Fade, 80 |

The gear's `aria-expanded` is the one record of open or closed. These are transitions, not keyframes, so a toggle halfway continues from the current position.

## In 3D

- **Clock.** Drive each moment from one elapsed-time value per effect, stepped as above. Commit the Score before the first animated frame.
- **Ship, puff, Debris, disintegrate:** camera-facing sprites. Tilt is `SpriteMaterial.rotation` (+12deg there: three.js turns counter-clockwise for positive values, CSS clockwise). Stretch is `sprite.scale`. The puff is a child of the Ship.
- **Silhouette:** Ship has a hit frame. Debris has none: draw it as one flat `text` colour through the sprite's alpha.
- **Shake:** offset the camera, not the objects, by the world height of 1u or 2u at the Ship's depth. In 2D the objects move, because a transform on the playfield would shift them all.
- **Pull:** move along the Corridor's down axis to the Event Horizon depth. Freeze the Corridor's scroll at 0.
- **Beam clear:** in 3D the Beam passes the camera, so award and flash at that moment: a `text` strip on the screen edge the Beam leaves by.
- **Pops, overlay, Settings:** stay DOM, above the canvas, with the same CSS. A pop is placed at the projected Ship or Debris position.
- **Hitboxes never read animated values.**

## pixelfx verdict per moment

From the shortlist in the [pixelfx evaluation](../pixelfx-evaluation/evaluation.md). "Own sheet" = our sprite strip or CSS. The 2D game uses no pixelfx.

| Moment | Shortlisted effect | Verdict | Why |
|---|---|---|---|
| Boost | `scifi/jetpack` | **Own sheet** (`thruster-puff`) | 2.0s loop against a 180ms one-shot |
| Beam clear | none | **Own CSS** strip | Nothing shortlisted; it is one rectangle |
| "+10" / "+5" | `ui/crit-number`, `ui/coin-collect`, `pickups/collect-burst` | **Own DOM text** | 1.35 to 2.45s against 480 / 400ms; DOM text stays sharp |
| Debris hit, flash | `impacts/hit-flash` | **`impacts/hit-flash`** in 3D, own silhouette as fallback | Its 70ms freeze matches ours. Freeze only the Debris, not the Run. Its ink lasts 358ms, so start the disintegrate over it at 70 |
| Debris hit, break-up | `spawn/disintegrate` | **Own sheet** (`debris-disintegrate`) | 3.4s against 300ms |
| Crash | `impacts/hit-flash` | **Own sheet** (Ship hit frame) | Ship frame already exists; no actor mask needed |
| Death pull, swallow | `spawn/disintegrate`, `spawn/poof` | **Own motion** | 3.4s and 1.6s against 410ms; neither stretches the Ship |
| Game over in | `ui/combo-counter`, `transitions/*` | **Own CSS** | 1.45 to 2.0s; would delay Play Again |
| New best | `ui/achievement` | **Own CSS** | 2.4s against 180ms |
| Run start | `ui/countdown` | **None** | 3.1s before play; Run start is 0ms |
| Settings | none | **Own CSS** | DOM panel |

**Browser proof still owed** for `impacts/hit-flash`, the only effect chosen: every pixelfx trial was headless. Prove its look at game scale with our palette, its WebGL upload, and the Debris drawn as its actor. If that fails, use the silhouette; the timeline does not change.
The long effects could be reconsidered only if proven at a faster step rate.

## Still to judge

Timings other than the 70ms flash, the 12deg tilt and the shake size are design choices that need a feel check on a real phone.
