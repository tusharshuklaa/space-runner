import type { Simulation } from "./create-simulation";

interface PauseControllerDeps {
  simulation: Simulation;
  isSettingsOpen: () => boolean;
  isMusicOn: () => boolean;
  pauseAudio: () => void;
  resumeAudio: () => void;
  resetFrameClock: () => void;
  onPauseChange?: (paused: boolean) => void;
}

interface PauseController {
  isPaused: () => boolean;
  pause: () => boolean;
  resume: () => boolean;
  reset: () => void;
}

export default function createPauseController(deps: PauseControllerDeps): PauseController {
  const {
    simulation,
    isSettingsOpen,
    isMusicOn,
    pauseAudio,
    resumeAudio,
    resetFrameClock,
    onPauseChange,
  } = deps;

  const pause = (): boolean => {
    if (isSettingsOpen() || !simulation.setPaused(true)) return false;
    pauseAudio();
    onPauseChange?.(true);
    return true;
  };

  const resume = (): boolean => {
    if (!simulation.setPaused(false)) return false;
    resetFrameClock();
    if (simulation.getState().phase === "playing" && isMusicOn()) {
      resumeAudio();
    }
    onPauseChange?.(false);
    return true;
  };

  const reset = (): void => {
    const wasPaused = simulation.setPaused(false);
    resetFrameClock();
    if (wasPaused) {
      onPauseChange?.(false);
    }
  };

  return {
    isPaused: () => simulation.isPaused(),
    pause,
    resume,
    reset,
  };
}
