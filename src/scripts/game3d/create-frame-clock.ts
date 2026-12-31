interface FrameClock {
  tick: (nowMs: number) => number;
  reset: () => void;
}

export default function createFrameClock(maxDtSeconds = 0.1): FrameClock {
  let lastTimeMs: number | null = null;

  return {
    tick(nowMs: number): number {
      if (lastTimeMs === null) {
        lastTimeMs = nowMs;
        return 0;
      }
      const rawDt = (nowMs - lastTimeMs) / 1000;
      lastTimeMs = nowMs;
      return Math.min(maxDtSeconds, Math.max(0, rawDt));
    },
    reset(): void {
      lastTimeMs = null;
    },
  };
}
