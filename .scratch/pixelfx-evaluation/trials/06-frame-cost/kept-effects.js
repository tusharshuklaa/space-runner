import * as achievement from "pixelfx/fx/ui/achievement";
import * as coinCollect from "pixelfx/fx/ui/coin-collect";
import * as collectBurst from "pixelfx/fx/pickups/collect-burst";
import * as comboCounter from "pixelfx/fx/ui/combo-counter";
import * as countdown from "pixelfx/fx/ui/countdown";
import * as crtOff from "pixelfx/fx/transitions/crt-off";
import * as critNumber from "pixelfx/fx/ui/crit-number";
import * as diamondWipe from "pixelfx/fx/transitions/diamond-wipe";
import * as disintegrate from "pixelfx/fx/spawn/disintegrate";
import * as forceField from "pixelfx/fx/scifi/force-field";
import * as glitchWipe from "pixelfx/fx/transitions/glitch-wipe";
import * as hitFlash from "pixelfx/fx/impacts/hit-flash";
import * as jetpack from "pixelfx/fx/scifi/jetpack";
import * as poof from "pixelfx/fx/spawn/poof";

// KEPT only: verdicts in evidence/02 (hit-flash, disintegrate, poof),
// evidence/03 (force-field, jetpack, coin-collect, collect-burst,
// crit-number), evidence/04 (achievement, combo-counter, countdown,
// crt-off, glitch-wipe, diamond-wipe). Evidence/05 adds no new effect
// (hit-flash only). Rejects are deliberately absent.
// Per-effect imports only — never the fx barrel (pulls all 244 effects).
// Stock palette for every effect: one method for all effects.
// resolveOptions samples a caller's ramp to the effect default's
// length only (values stay the caller's), so trial ramps would not
// be interchangeable — stock keeps the method reproducible.
// acting: hit/death moments plus kept effects with act data.
export const KEPT_EFFECTS = [
  { id: "impacts/hit-flash", mod: hitFlash, moment: "Debris hit", acting: true },
  { id: "spawn/disintegrate", mod: disintegrate, moment: "Ship swallowed at Event Horizon", acting: true },
  { id: "spawn/poof", mod: poof, moment: "Ship swallowed at Event Horizon", acting: true },
  { id: "scifi/force-field", mod: forceField, moment: "Ship shield-ish (dome)", acting: true },
  { id: "scifi/jetpack", mod: jetpack, moment: "Boost feedback", acting: false },
  { id: "ui/coin-collect", mod: coinCollect, moment: "Score pop (+10 Beam)", acting: false },
  { id: "pickups/collect-burst", mod: collectBurst, moment: "Score pop (+5 Debris)", acting: false },
  { id: "ui/crit-number", mod: critNumber, moment: "Score pop (+10/+5)", options: { text: "+10", label: "BEAM" }, acting: false },
  { id: "ui/achievement", mod: achievement, moment: "Leaderboard reveal", acting: false },
  { id: "ui/combo-counter", mod: comboCounter, moment: "Game-over overlay", acting: false },
  { id: "ui/countdown", mod: countdown, moment: "Run start", acting: false },
  { id: "transitions/crt-off", mod: crtOff, moment: "Overlay/screen transition", acting: false },
  { id: "transitions/glitch-wipe", mod: glitchWipe, moment: "Overlay/screen transition", acting: false },
  { id: "transitions/diamond-wipe", mod: diamondWipe, moment: "Overlay/screen transition", acting: false },
];
