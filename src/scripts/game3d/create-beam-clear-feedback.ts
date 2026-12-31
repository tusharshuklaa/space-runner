import replay from "../replay";

interface BeamClearFeedback {
  trigger: (xPx: number, yPx: number, reducedMotion: boolean) => void;
  setPaused: (paused: boolean) => void;
  clear: () => void;
}

const STRIP_DURATION_MS = 120;
const POP_DURATION_MS = 480;

export default function createBeamClearFeedback(
  stage: HTMLElement,
  pop: HTMLElement,
): BeamClearFeedback {
  let stripTimer: ReturnType<typeof setTimeout> | null = null;
  let stripRemainingMs = 0;
  let stripStartedAt = 0;
  let popTimer: ReturnType<typeof setTimeout> | null = null;
  let popRemainingMs = 0;
  let popStartedAt = 0;
  let popAnimation: Animation | null = null;
  let paused = false;

  const scheduleStripClear = (ms: number) => {
    stripRemainingMs = ms;
    stripStartedAt = Date.now();
    stripTimer = setTimeout(() => {
      stage.classList.remove("isCleared3d");
      stripTimer = null;
      stripRemainingMs = 0;
    }, ms);
  };

  const schedulePopClear = (ms: number) => {
    popRemainingMs = ms;
    popStartedAt = Date.now();
    popTimer = setTimeout(() => {
      popAnimation?.cancel();
      popAnimation = null;
      popTimer = null;
      popRemainingMs = 0;
    }, ms);
  };

  const clear = () => {
    if (stripTimer !== null) {
      clearTimeout(stripTimer);
      stripTimer = null;
    }
    if (popTimer !== null) {
      clearTimeout(popTimer);
      popTimer = null;
    }
    stripRemainingMs = 0;
    popRemainingMs = 0;
    stage.classList.remove("isCleared3d");
    popAnimation?.cancel();
    popAnimation = null;
  };

  const setPaused = (nextPaused: boolean) => {
    if (paused === nextPaused) return;
    paused = nextPaused;
    if (paused) {
      if (stripTimer !== null) {
        clearTimeout(stripTimer);
        stripTimer = null;
        stripRemainingMs = Math.max(0, stripRemainingMs - (Date.now() - stripStartedAt));
        stage.classList.remove("isCleared3d");
      }
      if (popTimer !== null) {
        clearTimeout(popTimer);
        popTimer = null;
        popRemainingMs = Math.max(0, popRemainingMs - (Date.now() - popStartedAt));
      }
      popAnimation?.pause?.();
      return;
    }

    if (stripRemainingMs > 0) {
      replay(stage, "isCleared3d");
      scheduleStripClear(stripRemainingMs);
    }
    if (popRemainingMs > 0 && popAnimation) {
      popAnimation.play?.();
      schedulePopClear(popRemainingMs);
    }
  };

  const trigger = (xPx: number, yPx: number, reducedMotion: boolean) => {
    clear();

    const x = Math.round(xPx);
    const y = Math.round(yPx);

    if (!reducedMotion) {
      if (paused) {
        stripRemainingMs = STRIP_DURATION_MS;
      } else {
        replay(stage, "isCleared3d");
        scheduleStripClear(STRIP_DURATION_MS);
      }
    }

    // Use Web Animations API so projected coordinates never write inline style attributes (CSP).
    if (typeof pop.animate === "function") {
      const keyframes: Keyframe[] = reducedMotion
        ? [
            { transform: `translate(${x}px, ${y}px)`, opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 1 },
          ]
        : [
            { transform: `translate(${x}px, ${y}px)`, opacity: 1, offset: 0 },
            { transform: `translate(${x}px, ${y - 16}px)`, opacity: 1, offset: 2 / 3 },
            { transform: `translate(${x}px, ${y - 24}px)`, opacity: 0, offset: 1 },
          ];
      popAnimation = pop.animate(keyframes, {
        duration: POP_DURATION_MS,
        easing: reducedMotion ? "steps(1)" : "steps(8)",
        fill: "none",
      });
      if (paused) {
        popAnimation.pause?.();
        popRemainingMs = POP_DURATION_MS;
      } else {
        schedulePopClear(POP_DURATION_MS);
      }
    }
  };

  return { trigger, setPaused, clear };
}
