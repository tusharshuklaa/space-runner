import { __MUSIC_PREF_KEY__ } from "../constants";
import endRun from "../end-run";
import guardGameOver from "../guard-game-over";
import loadCloud from "../load-cloud";
import offerSignInHint from "../offer-sign-in-hint";
import recordRun from "../record-run";
import Score from "../Score";
import showGlobalLeaderboard from "../show-global-leaderboard";
import showProfilePanel from "../show-profile-panel";
import Sound from "../sound";
import toggleSettings from "../toggle-settings";
import { $ } from "../util";
import createBeamClearFeedback from "./create-beam-clear-feedback";
import createDebrisScorePopPool from "./create-debris-score-pop-pool";
import createPauseController from "./create-pause-controller";
import createPauseOverlay from "./create-pause-overlay";
import createPixelfxHitFlashPool from "./create-pixelfx-hit-flash-pool";
import createRenderer from "./create-renderer";
import createSimulation, { type DeathCause } from "./create-simulation";
import getRunShortcutAction from "./get-run-shortcut-action";
import isBoostKey3d from "./is-boost-key-3d";
import isFireKey3d from "./is-fire-key-3d";

const UI_TARGET_SELECTOR =
  "button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay, .pauseOverlay, .fireBtn3d";
const EDITABLE_TARGET_SELECTOR = "input, textarea, select, [contenteditable='true']";

const syncCloudBest = (score: number) =>
  loadCloud()
    .then((cloud) => cloud?.savePersonalBest(score))
    .catch((error) => console.warn("Cloud sync failed; scores stay on this device.", error));

export default function startGame3d(): void {
  const playBtn = $("#startGameBtn") as HTMLElement;
  const overlay = $("#overlay") as HTMLElement;
  const musicBtn = $("#toggleMusic") as HTMLElement;
  const musicLabel = $("#musicLabel") as HTMLElement;
  const settingsButton = $("#toggleSettings") as HTMLElement;
  const closeSettingsButton = document.querySelector("#closeSettings");
  const resetScores = $("#resetScores") as HTMLElement;
  const currentScore = $("#cScore") as HTMLElement;
  const playfield = $(".gameContainer") as HTMLElement;

  const canvas = document.createElement("canvas");
  canvas.className = "game3dCanvas";
  canvas.setAttribute("aria-hidden", "true");
  playfield.appendChild(canvas);

  const countdown = document.createElement("div");
  countdown.className = "countdown3d";
  countdown.setAttribute("role", "status");
  playfield.appendChild(countdown);

  const clearStrip = document.createElement("div");
  clearStrip.className = "clearStrip3d";
  clearStrip.setAttribute("aria-hidden", "true");
  playfield.appendChild(clearStrip);

  const scorePop = document.createElement("span");
  scorePop.className = "scorePop3d";
  scorePop.setAttribute("aria-hidden", "true");
  playfield.appendChild(scorePop);

  const clearFeedback = createBeamClearFeedback(playfield, scorePop);
  const debrisScorePops = createDebrisScorePopPool(playfield);
  const fireBtn = document.createElement("button");
  fireBtn.type = "button";
  fireBtn.className = "btn btnPrimary fireBtn3d hidden";
  fireBtn.textContent = "Fire";
  (playfield.parentElement ?? document.body).appendChild(fireBtn);

  const musicFormat = new Audio().canPlayType('audio/ogg; codecs="vorbis"') ? "ogg" : "mp3";
  const bgMusic = new Sound(`./dist/assets/audio/bgMusic.${musicFormat}`);
  const hitSound = new Sound("./dist/assets/audio/hit.mp3");
  const fireSound = new Sound("./dist/assets/audio/fire.wav");
  const scoreSystem = new Score();
  let renderer: ReturnType<typeof createRenderer> | null = null;
  const simulation = createSimulation(undefined, {
    onBeamClear: (event) => {
      renderer?.queueBeamClear(event);
    },
    onDebrisDestroyed: (event) => {
      renderer?.queueDebrisDestroyed(event);
    },
  });
  renderer = createRenderer(canvas, playfield, simulation);
  const pixelfxHitFlash = createPixelfxHitFlashPool(renderer.scene);

  let isMusicOn = false;
  try {
    isMusicOn = (localStorage.getItem(__MUSIC_PREF_KEY__) || "false") === "true";
  } catch {}
  let cues: AudioContext | undefined;

  const playCue = (frequency: number, endFrequency = frequency) => {
    if (!isMusicOn || !cues) return;
    const tone = cues.createOscillator();
    const volume = cues.createGain();
    const start = cues.currentTime;
    tone.type = "triangle";
    tone.frequency.setValueAtTime(frequency, start);
    tone.frequency.exponentialRampToValueAtTime(endFrequency, start + 0.12);
    volume.gain.setValueAtTime(0, start);
    volume.gain.linearRampToValueAtTime(0.22, start + 0.005);
    volume.gain.exponentialRampToValueAtTime(0.001, start + 0.14);
    tone.connect(volume).connect(cues.destination);
    tone.start(start);
    tone.stop(start + 0.14);
  };

  const updateMusicButton = () => {
    musicBtn.setAttribute("aria-pressed", `${isMusicOn}`);
    musicLabel.textContent = isMusicOn ? "Music on" : "Music off";
  };

  const setMusicPreference = () => {
    isMusicOn = !isMusicOn;
    updateMusicButton();
    if (isMusicOn) {
      playBgMusic();
    } else {
      bgMusic.stop();
      hitSound.stop();
      fireSound.stop();
    }
    try {
      localStorage.setItem(__MUSIC_PREF_KEY__, isMusicOn.toString());
    } catch {}
  };

  const playBgMusic = () => {
    if (isMusicOn) {
      bgMusic.loopOn();
      bgMusic.play();
      if (window.AudioContext) {
        cues ??= new AudioContext();
        if (cues.state !== "running") void cues.resume().catch(console.warn);
      }
    }
  };

  const isSettingsOpen = () => settingsButton.getAttribute("aria-expanded") === "true";

  const isUiBlocked = () =>
    !overlay.classList.contains("hidden") || isSettingsOpen() || pauseController.isPaused();

  const syncFireButton = () => {
    fireBtn.classList.toggle("hidden", isUiBlocked() || simulation.getState().phase !== "playing");
  };

  let pauseOverlay: ReturnType<typeof createPauseOverlay>;
  const pauseController = createPauseController({
    simulation,
    isSettingsOpen,
    isMusicOn: () => isMusicOn,
    pauseAudio: () => {
      bgMusic.stop();
    },
    resumeAudio: playBgMusic,
    resetFrameClock: () => {
      renderer.resetClock();
    },
    onPauseChange: (paused) => {
      clearFeedback.setPaused(paused);
      debrisScorePops.setPaused(paused);
      if (paused) {
        pauseOverlay.show();
      } else {
        pauseOverlay.hide();
      }
      syncFireButton();
    },
  });
  pauseOverlay = createPauseOverlay(playfield.parentElement ?? document.body, () => {
    pauseController.resume();
  });

  const triggerBoost = (): boolean => {
    if (!simulation.boost()) return false;
    playCue(260, 800);
    return true;
  };

  const triggerFire = (): boolean => {
    if (isUiBlocked() || !simulation.fire()) return false;
    if (isMusicOn) {
      if (fireSound.sound.readyState > 0) fireSound.sound.currentTime = 0;
      fireSound.play();
    }
    return true;
  };

  const startRun = () => {
    const orientation = screen.orientation;
    if (matchMedia("(pointer: coarse)").matches && orientation?.lock) {
      const fullscreen = document.fullscreenElement
        ? Promise.resolve()
        : document.documentElement.requestFullscreen();
      void fullscreen
        .then(() => orientation.lock("landscape"))
        .catch((error: unknown) => {
          console.warn("Could not start fullscreen landscape play.", error);
        });
    }
    currentScore.textContent = "0";
    clearFeedback.clear();
    debrisScorePops.clear();
    pixelfxHitFlash.clear();
    playfield.classList.remove("isSwallowed", "isCrashing", "isSwallowing");
    simulation.start(3);
    pauseController.reset();
    overlay.classList.add("hidden");
    // A hidden button keeps focus for one more frame; blur so a quick key never restarts.
    playBtn.blur();
    syncFireButton();
    playBgMusic();
  };

  const showGameOver = () => {
    // Advance dying -> gameover immediately if endRun's timer beat the next rAF tick.
    simulation.skipDeath(true);
    overlay.classList.add("isGameOver");
    overlay.classList.remove("hidden");
    syncFireButton();
    guardGameOver($(".screen") as HTMLElement);
    playBtn.focus();
    offerSignInHint().catch((error) => console.warn("Sign-in hint unavailable.", error));
  };

  const handleDeath = (cause: DeathCause) => {
    clearFeedback.clear();
    debrisScorePops.clear();
    syncFireButton();
    if (isMusicOn) {
      bgMusic.stop();
      hitSound.play();
    }
    const finalScore = simulation.getState().score;
    const saveRun = () => {
      try {
        recordRun(scoreSystem, finalScore);
      } catch (error) {
        console.warn("Could not persist score locally.", error);
      }
      showGlobalLeaderboard(syncCloudBest(finalScore));
    };
    endRun(playfield, cause, saveRun, showGameOver);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "Escape" && isSettingsOpen()) {
      toggleSettings();
      syncFireButton();
      return;
    }
    const target = e.target instanceof Element ? e.target : null;
    const runControlTarget = target?.closest("#startGameBtn, .pauseResumeBtn");
    const runAction = getRunShortcutAction({
      key: e.key,
      phase: simulation.getState().phase,
      paused: pauseController.isPaused(),
      blocked: isSettingsOpen() || (!!target?.closest(UI_TARGET_SELECTOR) && !runControlTarget),
      repeat: e.repeat,
    });
    if (runAction) {
      e.preventDefault();
      if (runAction === "start") {
        startRun();
      } else if (runAction === "pause") {
        pauseController.pause();
      } else {
        pauseController.resume();
      }
      return;
    }
    if (pauseController.isPaused()) {
      if (e.key === "Escape" && !e.repeat) {
        e.preventDefault();
        pauseController.resume();
      }
      return;
    }
    if (isUiBlocked()) return;
    if (e.target instanceof Element && e.target.closest(EDITABLE_TARGET_SELECTOR)) return;
    if (e.key === " ") e.preventDefault();
    if (isFireKey3d(e)) {
      if (triggerFire() && e.key !== " ") e.preventDefault();
      return;
    }
    if (isBoostKey3d(e) && triggerBoost()) {
      e.preventDefault();
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      onWindowBlur();
    }
  };

  const onWindowBlur = () => {
    if (!pauseController.pause()) bgMusic.stop();
  };

  const onContextMenu = (e: MouseEvent) => {
    if (isUiBlocked()) return;
    if (e.target instanceof Element && e.target.closest(UI_TARGET_SELECTOR)) return;
    e.preventDefault();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (isUiBlocked()) return;
    if (e.target instanceof Element && e.target.closest(UI_TARGET_SELECTOR)) return;
    if (e.pointerType === "mouse" && e.button === 2) {
      e.preventDefault();
      triggerFire();
      return;
    }
    if (e.pointerType === "mouse" && e.button !== 0) return;
    triggerBoost();
  };

  const onFireBtnPointerDown = (e: PointerEvent) => {
    e.stopPropagation();
    e.preventDefault();
    triggerFire();
  };

  const onFireBtnClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (e.detail === 0) triggerFire();
  };

  renderer.setOnDeath(handleDeath);
  renderer.setOnBeamClear((event, screenPos) => {
    currentScore.textContent = `${event.score}`;
    scorePop.textContent = `+${event.points}`;
    clearFeedback.trigger(screenPos.x, screenPos.y, simulation.getState().reducedMotion);
  });
  renderer.setOnDebrisDestroyed((event, screenPos) => {
    currentScore.textContent = `${event.score}`;
    debrisScorePops.trigger(
      screenPos.x,
      screenPos.y,
      simulation.getState().reducedMotion,
      event.points,
    );
  });
  renderer.setDebrisHitFlashHandler(pixelfxHitFlash.trigger);
  renderer.registerUpdater((state, dtSeconds) => {
    const digit = state.countdownMs > 0 ? String(Math.ceil(state.countdownMs / 1000)) : "";
    if (countdown.textContent !== digit) {
      countdown.textContent = digit;
      playCue(digit ? 440 : 880);
      syncFireButton();
    }
    pixelfxHitFlash.update(dtSeconds * 1000);
  });
  updateMusicButton();
  scoreSystem.updateLeaderboard();

  playBtn.addEventListener("click", startRun);
  musicBtn.addEventListener("click", setMusicPreference);
  resetScores.addEventListener("click", () => {
    scoreSystem.resetLeaderBoard();
  });
  settingsButton.addEventListener("click", () => {
    toggleSettings();
    syncFireButton();
  });
  closeSettingsButton?.addEventListener("click", () => {
    toggleSettings();
    syncFireButton();
  });
  fireBtn.addEventListener("pointerdown", onFireBtnPointerDown);
  fireBtn.addEventListener("click", onFireBtnClick);
  playfield.addEventListener("contextmenu", onContextMenu);
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("blur", onWindowBlur);

  renderer.start();
  showProfilePanel(undefined, (name) => {
    scoreSystem.setLocalName(name);
  }).catch((error) => console.warn("Sign-in unavailable.", error));
}
