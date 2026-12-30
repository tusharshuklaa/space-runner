import * as bluntHit from "pixelfx/fx/impacts/blunt-hit";
import * as disintegrate from "pixelfx/fx/spawn/disintegrate";
import * as dissolveBurn from "pixelfx/fx/spawn/dissolve-burn";
import * as heavyLanding from "pixelfx/fx/impacts/heavy-landing";
import * as hitFlash from "pixelfx/fx/impacts/hit-flash";
import * as poof from "pixelfx/fx/spawn/poof";

// Per-effect imports only — never the fx barrel (pulls all 244 effects).
// Moment mapping per spec: impacts → Debris hit / crash;
// spawn & death → Ship swallowed at the Event Horizon.
export const EFFECTS = [
  { id: "impacts/hit-flash", mod: hitFlash, moment: "Debris hit (Ship takes a hit)" },
  { id: "impacts/blunt-hit", mod: bluntHit, moment: "Crash / Debris hit (heavy thud)" },
  { id: "impacts/heavy-landing", mod: heavyLanding, moment: "Crash (ground impact)" },
  { id: "spawn/disintegrate", mod: disintegrate, moment: "Ship swallowed at Event Horizon" },
  { id: "spawn/poof", mod: poof, moment: "Ship swallowed at Event Horizon" },
  { id: "spawn/dissolve-burn", mod: dissolveBurn, moment: "Ship swallowed at Event Horizon" },
];