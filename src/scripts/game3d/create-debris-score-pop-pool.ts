interface DebrisScorePopPool {
  trigger: (xPx: number, yPx: number, reducedMotion: boolean, points: number) => void;
  setPaused: (paused: boolean) => void;
  clear: () => void;
  dispose: () => void;
}

const POP_DELAY_MS = 70;
const POP_DURATION_MS = 400;

interface PopSlot {
  el: HTMLElement;
  delayTimer: ReturnType<typeof setTimeout> | null;
  endTimer: ReturnType<typeof setTimeout> | null;
  remainingMs: number;
  startedAt: number;
  pending: { x: number; y: number; reducedMotion: boolean } | null;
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
    container.appendChild(el);
    return {
      el,
      delayTimer: null,
      endTimer: null,
      remainingMs: 0,
      startedAt: 0,
      pending: null,
      animation: null,
    };
  });
  let cursor = 0;
  let paused = false;

  const stopSlot = (slot: PopSlot) => {
    if (slot.delayTimer !== null) {
      clearTimeout(slot.delayTimer);
      slot.delayTimer = null;
    }
    if (slot.endTimer !== null) {
      clearTimeout(slot.endTimer);
      slot.endTimer = null;
    }
    slot.remainingMs = 0;
    slot.pending = null;
    slot.animation?.cancel();
    slot.animation = null;
  };

  const scheduleEnd = (slot: PopSlot, ms: number) => {
    slot.remainingMs = ms;
    slot.startedAt = Date.now();
    slot.endTimer = setTimeout(() => {
      slot.animation?.cancel();
      slot.animation = null;
      slot.endTimer = null;
      slot.remainingMs = 0;
    }, ms);
  };

  const startPopAnimation = (slot: PopSlot) => {
    const pending = slot.pending;
    slot.pending = null;
    if (!pending || typeof slot.el.animate !== "function") {
      slot.remainingMs = 0;
      return;
    }
    const { x, y, reducedMotion } = pending;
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
    scheduleEnd(slot, POP_DURATION_MS);
  };

  const scheduleDelay = (slot: PopSlot, ms: number) => {
    slot.remainingMs = ms;
    slot.startedAt = Date.now();
    slot.delayTimer = setTimeout(() => {
      slot.delayTimer = null;
      startPopAnimation(slot);
    }, ms);
  };

  const clear = () => {
    for (const slot of slots) {
      stopSlot(slot);
    }
  };

  const setPaused = (nextPaused: boolean) => {
    if (paused === nextPaused) return;
    paused = nextPaused;
    for (const slot of slots) {
      if (paused) {
        if (slot.delayTimer !== null) {
          clearTimeout(slot.delayTimer);
          slot.delayTimer = null;
          slot.remainingMs = Math.max(0, slot.remainingMs - (Date.now() - slot.startedAt));
        }
        if (slot.endTimer !== null) {
          clearTimeout(slot.endTimer);
          slot.endTimer = null;
          slot.remainingMs = Math.max(0, slot.remainingMs - (Date.now() - slot.startedAt));
        }
        slot.animation?.pause?.();
        continue;
      }

      if (slot.pending && slot.remainingMs > 0) {
        scheduleDelay(slot, slot.remainingMs);
      } else if (slot.animation && slot.remainingMs > 0) {
        slot.animation.play?.();
        scheduleEnd(slot, slot.remainingMs);
      }
    }
  };

  const trigger = (xPx: number, yPx: number, reducedMotion: boolean, points: number) => {
    const slot = slots[cursor];
    cursor = (cursor + 1) % slots.length;
    stopSlot(slot);
    slot.el.textContent = `+${points}`;

    slot.pending = { x: Math.round(xPx), y: Math.round(yPx), reducedMotion };
    if (paused) {
      slot.remainingMs = POP_DELAY_MS;
      return;
    }
    scheduleDelay(slot, POP_DELAY_MS);
  };

  const dispose = () => {
    clear();
    for (const slot of slots) {
      slot.el.remove();
    }
  };

  return { trigger, setPaused, clear, dispose };
}
