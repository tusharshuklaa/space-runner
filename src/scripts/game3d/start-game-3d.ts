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
import createPauseController from "./create-pause-controller";
import createPauseOverlay from "./create-pause-overlay";
import createRenderer from "./create-renderer";
import createSimulation, { type DeathCause } from "./create-simulation";
import isBoostKey3d from "./is-boost-key-3d";

const UI_TARGET_SELECTOR =
  "button, a, input, select, textarea, label, form, .settingsModal, .gear, .overlay, .pauseOverlay";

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
  const resetScores = $("#resetScores") as HTMLElement;
  const currentScore = $("#cScore") as HTMLElement;
  const playfield = $(".gameContainer") as HTMLElement;

  document.body.classList.add("isMode3d");

  const canvas = document.createElement("canvas");
  canvas.className = "game3dCanvas";
  canvas.setAttribute("aria-hidden", "true");
  playfield.appendChild(canvas);

  const clearStrip = document.createElement("div");
  clearStrip.className = "clearStrip3d";
  clearStrip.setAttribute("aria-hidden", "true");
  playfield.appendChild(clearStrip);

  const scorePop = document.createElement("span");
  scorePop.className = "scorePop3d";
  scorePop.setAttribute("aria-hidden", "true");
  scorePop.textContent = "+10";
  playfield.appendChild(scorePop);

  const clearFeedback = createBeamClearFeedback(playfield, scorePop);
  const bgMusic = new Sound("./dist/assets/audio/bgMusic.ogg");
  const hitSound = new Sound("./dist/assets/audio/hit.mp3");
  const scoreSystem = new Score();
  const simulation = createSimulation();
  const renderer = createRenderer(canvas, playfield, simulation);

  let isMusicOn = (localStorage.getItem(__MUSIC_PREF_KEY__) || "false") === "true";

  const updateMusicButton = () => {
    musicBtn.setAttribute("aria-pressed", `${isMusicOn}`);
    musicLabel.textContent = isMusicOn ? "Music on" : "Music off";
  };

  const setMusicPreference = () => {
    isMusicOn = !isMusicOn;
    updateMusicButton();
    localStorage.setItem(__MUSIC_PREF_KEY__, isMusicOn.toString());
  };

  const playBgMusic = () => {
    if (isMusicOn) {
      bgMusic.loopOn();
      bgMusic.play();
    }
  };

  const isSettingsOpen = () => settingsButton.getAttribute("aria-expanded") === "true";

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
      if (paused) {
        pauseOverlay.show();
      } else {
        pauseOverlay.hide();
      }
    },
  });
  pauseOverlay = createPauseOverlay(playfield.parentElement ?? document.body, () => {
    pauseController.resume();
  });

  const isUiBlocked = () =>
    !overlay.classList.contains("hidden") || isSettingsOpen() || pauseController.isPaused();

  const startRun = () => {
    currentScore.textContent = "0";
    clearFeedback.clear();
    playfield.classList.remove("isSwallowed", "isCrashing", "isSwallowing");
    simulation.start();
    pauseController.reset();
    overlay.classList.add("hidden");
    // A hidden button keeps focus for one more frame; blur so a quick key never restarts.
    playBtn.blur();
    playBgMusic();
  };

  const showGameOver = () => {
    // Advance dying -> gameover immediately if endRun's timer beat the next rAF tick.
    if (simulation.getState().phase === "dying" && !simulation.skipDeath()) {
      simulation.step(1);
    }
    overlay.classList.add("isGameOver");
    overlay.classList.remove("hidden");
    guardGameOver($(".screen") as HTMLElement);
    playBtn.focus();
    offerSignInHint().catch((error) => console.warn("Sign-in hint unavailable.", error));
  };

  const handleDeath = (cause: DeathCause) => {
    clearFeedback.clear();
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
      return;
    }
    if (pauseController.isPaused()) {
      if (e.key === "Escape" && !e.repeat) {
        e.preventDefault();
        pauseController.resume();
      }
      return;
    }
    if (isUiBlocked() || !isBoostKey3d(e)) return;
    if (simulation.boost()) {
      e.preventDefault();
    }
  };

  const onVisibilityChange = () => {
    if (document.hidden) {
      pauseController.pause();
    }
  };

  const onWindowBlur = () => {
    pauseController.pause();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (isUiBlocked()) return;
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target instanceof Element && e.target.closest(UI_TARGET_SELECTOR)) return;
    simulation.boost();
  };

  renderer.setOnDeath(handleDeath);
  renderer.setOnBeamClear((event, screenPos) => {
    currentScore.textContent = `${event.score}`;
    clearFeedback.trigger(screenPos.x, screenPos.y, simulation.getState().reducedMotion);
  });
  updateMusicButton();
  scoreSystem.updateLeaderboard();

  playBtn.addEventListener("click", startRun);
  musicBtn.addEventListener("click", setMusicPreference);
  resetScores.addEventListener("click", () => {
    scoreSystem.resetLeaderBoard();
  });
  settingsButton.addEventListener("click", toggleSettings);
  document.addEventListener("keydown", onKeyDown);
  document.addEventListener("pointerdown", onPointerDown);
  document.addEventListener("visibilitychange", onVisibilityChange);
  window.addEventListener("blur", onWindowBlur);

  renderer.start();
  showProfilePanel().catch((error) => console.warn("Sign-in unavailable.", error));
}
