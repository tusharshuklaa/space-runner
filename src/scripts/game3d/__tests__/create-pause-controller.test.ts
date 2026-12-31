import { describe, expect, test } from "bun:test";
import createFrameClock from "../create-frame-clock";
import createPauseController from "../create-pause-controller";
import createSimulation from "../create-simulation";

const makeHarness = (options: { settingsOpen?: boolean; musicOn?: boolean } = {}) => {
  const simulation = createSimulation({
    shipStartY: 6,
    gravity: -20,
    forwardSpeed: 10,
    eventHorizonY: 0,
    eventHorizonDeathMs: 280,
  });
  const frameClock = createFrameClock(0.1);
  let settingsOpen = options.settingsOpen ?? false;
  let musicOn = options.musicOn ?? true;
  let audioPauseCalls = 0;
  let audioResumeCalls = 0;
  let clockResetCalls = 0;
  const changes: boolean[] = [];

  const controller = createPauseController({
    simulation,
    isSettingsOpen: () => settingsOpen,
    isMusicOn: () => musicOn,
    pauseAudio: () => {
      audioPauseCalls += 1;
    },
    resumeAudio: () => {
      audioResumeCalls += 1;
    },
    resetFrameClock: () => {
      clockResetCalls += 1;
      frameClock.reset();
    },
    onPauseChange: (paused) => {
      changes.push(paused);
    },
  });

  return {
    simulation,
    frameClock,
    controller,
    setSettingsOpen: (open: boolean) => {
      settingsOpen = open;
    },
    setMusicOn: (on: boolean) => {
      musicOn = on;
    },
    getAudioPauseCalls: () => audioPauseCalls,
    getAudioResumeCalls: () => audioResumeCalls,
    getClockResetCalls: () => clockResetCalls,
    changes,
  };
};

describe("createPauseController", () => {
  test("pauses during active Run, freezes simulation and Boost, and resumes with zero dt spike", () => {
    const h = makeHarness({ musicOn: true });
    h.simulation.start();

    expect(h.frameClock.tick(1000)).toBe(0);
    h.simulation.step(h.frameClock.tick(1016));
    const beforePause = structuredClone(h.simulation.getState());

    expect(h.controller.pause()).toBe(true);
    expect(h.controller.isPaused()).toBe(true);
    expect(h.getAudioPauseCalls()).toBe(1);
    expect(h.changes).toEqual([true]);

    // Second blur event while already paused is a complete no-op.
    expect(h.controller.pause()).toBe(false);
    expect(h.getAudioPauseCalls()).toBe(1);
    expect(h.changes).toEqual([true]);

    // Suppressed stepping and Boost while paused.
    h.simulation.step(2.0);
    expect(h.simulation.boost()).toBe(false);
    expect(h.simulation.getState().ship).toEqual(beforePause.ship);
    expect(h.simulation.getState().elapsedMs).toBe(beforePause.elapsedMs);

    // Resume after 60,000ms away resets frame clock so first frame produces 0 dt.
    expect(h.controller.resume()).toBe(true);
    expect(h.controller.isPaused()).toBe(false);
    expect(h.getClockResetCalls()).toBe(1);
    expect(h.getAudioResumeCalls()).toBe(1);
    expect(h.changes).toEqual([true, false]);

    const firstDt = h.frameClock.tick(61016);
    expect(firstDt).toBe(0);
    h.simulation.step(firstDt);
    expect(h.simulation.getState().ship).toEqual(beforePause.ship);

    // Subsequent frame advances normally.
    const secondDt = h.frameClock.tick(61032);
    expect(secondDt).toBeCloseTo(0.016, 6);
    h.simulation.step(secondDt);
    expect(h.simulation.getState().ship.z).toBeGreaterThan(beforePause.ship.z);

    // Repeated resume is a no-op.
    expect(h.controller.resume()).toBe(false);
    expect(h.getAudioResumeCalls()).toBe(1);
  });

  test("does not pause on idle, dying, gameover, or when Settings modal is open", () => {
    const h = makeHarness();

    // Idle (start overlay).
    expect(h.controller.pause()).toBe(false);
    expect(h.controller.isPaused()).toBe(false);
    expect(h.getAudioPauseCalls()).toBe(0);
    expect(h.changes).toEqual([]);

    // Active Run, but Settings modal open.
    h.simulation.start();
    h.setSettingsOpen(true);
    expect(h.controller.pause()).toBe(false);
    expect(h.controller.isPaused()).toBe(false);
    expect(h.getAudioPauseCalls()).toBe(0);
    expect(h.changes).toEqual([]);

    // Close Settings, step into Event Horizon death.
    h.setSettingsOpen(false);
    h.simulation.step(1.0);
    expect(h.simulation.getState().phase).toBe("dying");
    expect(h.controller.pause()).toBe(false);
    expect(h.controller.isPaused()).toBe(false);

    // Advance into gameover.
    h.simulation.step(0.28);
    expect(h.simulation.getState().phase).toBe("gameover");
    expect(h.controller.pause()).toBe(false);
    expect(h.controller.isPaused()).toBe(false);
    expect(h.getAudioPauseCalls()).toBe(0);
    expect(h.changes).toEqual([]);
  });

  test("pauses audio on blur and keeps music muted on resume when music preference is off", () => {
    const h = makeHarness({ musicOn: false });
    h.simulation.start();

    expect(h.controller.pause()).toBe(true);
    expect(h.getAudioPauseCalls()).toBe(1);

    expect(h.controller.resume()).toBe(true);
    expect(h.getAudioResumeCalls()).toBe(0);

    // If player toggles music preference off while paused, resume does not restore it.
    h.setMusicOn(true);
    expect(h.controller.pause()).toBe(true);
    h.setMusicOn(false);
    expect(h.controller.resume()).toBe(true);
    expect(h.getAudioResumeCalls()).toBe(0);
  });

  test("reset clears pause state, resets frame clock, and notifies listener", () => {
    const h = makeHarness();
    h.simulation.start();
    h.frameClock.tick(1000);
    expect(h.controller.pause()).toBe(true);

    h.controller.reset();
    expect(h.controller.isPaused()).toBe(false);
    expect(h.getClockResetCalls()).toBe(1);
    expect(h.getAudioResumeCalls()).toBe(0);
    expect(h.changes).toEqual([true, false]);
    expect(h.frameClock.tick(99999)).toBe(0);
  });
});
