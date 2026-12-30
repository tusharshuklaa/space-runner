import * as collectBurst from "pixelfx/fx/pickups/collect-burst";
import * as coinCollect from "pixelfx/fx/ui/coin-collect";
import * as critNumber from "pixelfx/fx/ui/crit-number";
import * as empBlast from "pixelfx/fx/scifi/emp-blast";
import * as forceField from "pixelfx/fx/scifi/force-field";
import * as glitch from "pixelfx/fx/scifi/glitch";
import * as hologram from "pixelfx/fx/scifi/hologram";
import * as jetpack from "pixelfx/fx/scifi/jetpack";

// Ticket 03 candidates: effect → game moment. Only `palette` is recolored;
// secondary ramps (sparks/metal/fringe/split) stay stock — see evidence.
export const CANDIDATES = [
  { id: "scifi/force-field", mod: forceField, moment: "Ship shield-ish moment (defensive dome)", options: {} },
  { id: "scifi/jetpack", mod: jetpack, moment: "Boost feedback (thrust)", options: {} },
  { id: "scifi/emp-blast", mod: empBlast, moment: "Ship shield-ish moment (defensive pulse)", options: {} },
  { id: "scifi/glitch", mod: glitch, moment: "Ship shield-ish moment (shield flicker)", options: {} },
  { id: "scifi/hologram", mod: hologram, moment: "Boost feedback (pre-Boost charge)", options: {} },
  { id: "ui/coin-collect", mod: coinCollect, moment: "Score pop (+10 Beam clear / +5 Debris)", options: {} },
  { id: "pickups/collect-burst", mod: collectBurst, moment: "Score pop (+5 Debris)", options: {} },
  { id: "ui/crit-number", mod: critNumber, moment: "Score pop (+10 Beam clear)", options: { text: "+10", label: "BEAM" } },
];
