interface DebrisScorePopPool {
  trigger: (xPx: number, yPx: number, reducedMotion: boolean) => void;
  clear: () => void;
  dispose: () => void;
}

const POP_DELAY_MS = 70;
const POP_DURATION_MS = 400;

interface PopSlot {
  el: HTMLElement;
  delayTimer: ReturnType<typeof setTimeout> | null;
  endTimer: ReturnType<typeof setTimeout> | null;
  animation: Animation | null;
}

export default function createDebrisScorePopPool(
  container: HTMLElement,
  poolSize = 6,
): DebrisScorePopPool {
  const slots: PopSlot[] = Array.from({ length: Math.max(1, poolSize) }, () => {
    const el = document.createElement("span");
    el.className = "scorePop3d scorePopDebris3d";
    el.setAttribute("aria-hidden", "true");
    el.textContent = "+5";
    container.appendChild(el);
    return { el, delayTimer: null, endTimer: null, animation: null };
  });
  let cursor = 0;

  const stopSlot = (slot: PopSlot) => {
    if (slot.delayTimer !== null) {
      clearTimeout(slot.delayTimer);
      slot.delayTimer = null;
    }
    if (slot.endTimer !== null) {
      clearTimeout(slot.endTimer);
      slot.endTimer = null;
    }
    slot.animation?.cancel();
    slot.animation = null;
  };

  const clear = () => {
    for (const slot of slots) {
      stopSlot(slot);
    }
  };

  const trigger = (xPx: number, yPx: number, reducedMotion: boolean) => {
    const slot = slots[cursor];
    cursor = (cursor + 1) % slots.length;
    stopSlot(slot);

    const x = Math.round(xPx);
    const y = Math.round(yPx);
    slot.delayTimer = setTimeout(() => {
      slot.delayTimer = null;
      if (typeof slot.el.animate !== "function") return;
      const keyframes: Keyframe[] = reducedMotion
        ? [
            { transform: `translate(${x}px, ${y}px)`, opacity: 1 },
            { transform: `translate(${x}px, ${y}px)`, opacity: 1 },
          ]
        : [
            { transform: `translate(${x}px, ${y}px)`, opacity: 1, offset: 0 },
            { transform: `translate(${x}px, ${y - 11}px)`, opacity: 1, offset: 2 / 3 },
            { transform: `translate(${x}px, ${y - 16}px)`, opacity: 0, offset: 1 },
          ];
      slot.animation = slot.el.animate(keyframes, {
        duration: POP_DURATION_MS,
        easing: reducedMotion ? "steps(1)" : "steps(8)",
        fill: "none",
      });
      slot.endTimer = setTimeout(() => {
        slot.animation?.cancel();
        slot.animation = null;
        slot.endTimer = null;
      }, POP_DURATION_MS);
    }, POP_DELAY_MS);
  };

  const dispose = () => {
    clear();
    for (const slot of slots) {
      slot.el.remove();
    }
  };

  return { trigger, clear, dispose };
}
