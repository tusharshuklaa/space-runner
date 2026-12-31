import replay from "../replay";

interface BeamClearFeedback {
  trigger: (xPx: number, yPx: number, reducedMotion: boolean) => void;
  clear: () => void;
}

const STRIP_DURATION_MS = 120;
const POP_DURATION_MS = 480;

export default function createBeamClearFeedback(
  stage: HTMLElement,
  pop: HTMLElement,
): BeamClearFeedback {
  let stripTimer: ReturnType<typeof setTimeout> | null = null;
  let popTimer: ReturnType<typeof setTimeout> | null = null;
  let popAnimation: Animation | null = null;

  const clear = () => {
    if (stripTimer !== null) {
      clearTimeout(stripTimer);
      stripTimer = null;
    }
    if (popTimer !== null) {
      clearTimeout(popTimer);
      popTimer = null;
    }
    stage.classList.remove("isCleared3d");
    popAnimation?.cancel();
    popAnimation = null;
  };

  const trigger = (xPx: number, yPx: number, reducedMotion: boolean) => {
    clear();

    const x = Math.round(xPx);
    const y = Math.round(yPx);

    if (!reducedMotion) {
      replay(stage, "isCleared3d");
      stripTimer = setTimeout(() => {
        stage.classList.remove("isCleared3d");
        stripTimer = null;
      }, STRIP_DURATION_MS);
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
      popTimer = setTimeout(() => {
        popAnimation?.cancel();
        popAnimation = null;
        popTimer = null;
      }, POP_DURATION_MS);
    }
  };

  return { trigger, clear };
}
