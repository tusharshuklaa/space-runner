import { actTiming } from "pixelfx";
import { createMeasurementPlayer } from "./create-measurement-player.js";

const nonTransparent = (out) => {
  let n = 0;
  for (let i = 3; i < out.length; i += 4) if (out[i] !== 0) n++;
  return n;
};

// Acting: meta act data (actTiming) + one 1/120 frame run. Window:
// one-shots run duration + 1.0s overshoot (to see post-duration
// transparency / done); loopers run exactly one period. first/last ink
// and first fully-transparent step after ink are measured, not guessed.
export function measureActing(id, mod, options = {}) {
  const act = actTiming(mod);
  const stepsRun = mod.meta.loop
    ? Math.ceil(mod.meta.duration * 120)
    : Math.ceil(mod.meta.duration * 120) + 120;
  const player = createMeasurementPlayer(mod, options);
  const out = new Uint8ClampedArray(player.w * player.h * 4);
  let firstInkStep = null;
  let lastInkStep = null;
  let firstTransparentAfterInkStep = null;
  let doneStep = null;
  for (let i = 0; i < stepsRun; i++) {
    player.step(out, 1 / 120);
    const ink = nonTransparent(out);
    if (ink > 0) {
      if (firstInkStep === null) firstInkStep = i;
      lastInkStep = i;
    } else if (firstInkStep !== null && firstTransparentAfterInkStep === null) {
      firstTransparentAfterInkStep = i;
    }
    if (doneStep === null && player.fx.done()) doneStep = i;
  }
  const sec = (step) => (step === null ? null : step / 120);
  return {
    id,
    loop: !!mod.meta.loop,
    duration: mod.meta.duration,
    stepsRun,
    window: mod.meta.loop ? "one-loop-period" : "duration+1.0s",
    actWindupSec: act ? act.windup : null,
    actRecoverySec: act ? act.recovery : null,
    actHits: act ? act.hits.map((h) => ({ ...h, freezeFrames120: Math.round(h.freeze * 120) })) : [],
    firstInkStep,
    firstInkSec: sec(firstInkStep),
    lastInkStep,
    lastInkSec: sec(lastInkStep),
    firstTransparentAfterInkStep,
    firstTransparentAfterInkSec: sec(firstTransparentAfterInkStep),
    doneStep,
    doneSec: sec(doneStep),
  };
}
