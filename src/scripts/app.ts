import addStars from "./add-stars";
import Character from "./character";
import { __MUSIC_PREF_KEY__ } from "./constants";
import endRun from "./end-run";
import guardGameOver from "./guard-game-over";
import loadCloud from "./load-cloud";
import Obstacles from "./obstacles";
import offerSignInHint from "./offer-sign-in-hint";
import recordRun from "./record-run";
import Score from "./Score";
import showGlobalLeaderboard from "./show-global-leaderboard";
import showProfilePanel from "./show-profile-panel";
import Sound from "./sound";
import toggleSettings from "./toggle-settings";
import { $ } from "./util";

const playBtn = $("#startGameBtn") as HTMLElement;
const overlay = $("#overlay") as HTMLElement;
const musicBtn = $("#toggleMusic") as HTMLElement;
const settingsButton = $("#toggleSettings") as HTMLElement;
const canvasEl = $("#starry") as HTMLCanvasElement;
const playfield = $(".gameContainer") as HTMLElement;

let screenHeight = 500;
let isMusicOn = true;

const bgMusic = new Sound("./dist/assets/audio/bgMusic.ogg");
const hitSound = new Sound("./dist/assets/audio/hit.mp3");
const obsts = new Obstacles(".obstacle");
const scoreSystem = new Score();
let player: Character;

const init = () => {
  const resetScores = $("#resetScores") as HTMLElement;

  addStars(canvasEl);
  fetchMusicPreference();
  scoreSystem.updateLeaderboard();
  screenHeight = document.documentElement.clientHeight;
  // Create random holes in pipes
  obsts.createHoles();

  // Play button click handler
  playBtn.addEventListener("click", startGame);

  // Music button setting listener
  musicBtn.addEventListener("click", setMusicPreference);

  // Reset scores listener
  resetScores.addEventListener("click", () => {
    scoreSystem.resetLeaderBoard();
  });

  // Settings button event listener
  settingsButton.addEventListener("click", toggleSettings);
  document.addEventListener("keydown", (e) => {
    const isOpen = settingsButton.getAttribute("aria-expanded") === "true";
    if (e.key === "Escape" && isOpen) toggleSettings();
  });

  // Only re-measure: running init() again would bind every listener twice.
  window.onresize = () => {
    screenHeight = document.documentElement.clientHeight;
  };
};

// Never awaited: the game must not wait for the network.
// The Run's Score is passed: it can be below the local board, which may hold another Player's.
const syncCloudBest = (score: number) =>
  loadCloud()
    .then((cloud) => cloud?.savePersonalBest(score))
    .catch((error) => console.warn("Cloud sync failed; scores stay on this device.", error));

const fetchMusicPreference = () => {
  const musicPref = localStorage.getItem(__MUSIC_PREF_KEY__) || "false";
  isMusicOn = musicPref === "true";

  toggleMusicPrefBtn();
};

const toggleMusicPrefBtn = () => {
  musicBtn.setAttribute("aria-pressed", `${isMusicOn}`);
  ($("#musicLabel") as HTMLElement).textContent = isMusicOn ? "Music on" : "Music off";
};

const setMusicPreference = () => {
  isMusicOn = !isMusicOn;
  toggleMusicPrefBtn();

  const musicPrefVal = isMusicOn.toString();
  localStorage.setItem(__MUSIC_PREF_KEY__, musicPrefVal);
};

const playBgMusic = () => {
  if (isMusicOn) {
    bgMusic.loopOn();
    bgMusic.play();
  }
};

const startGame = () => {
  // Built per Run so it measures the current screen.
  player = new Character("#character", obsts.width, screenHeight);
  // Reset pipe positions
  obsts.resetPosition();
  // Play background music in loop
  playBgMusic();
  // Enable player jumping controls
  player.enableJumping();
  // Remove overlay
  overlay.classList.add("hidden");
  // A hidden button keeps focus for one more frame, so a quick Boost key would start a second Run.
  playBtn.blur();
  playfield.classList.remove("isSwallowed");
  player.initiateGravity(screenHeight, hitDetection);

  obsts.move();
};

const hitDetection = (gravity: number) => {
  if (
    player.isHit(screenHeight, {
      pipe1Left: obsts.getLeftOf(0),
      pipe2Left: obsts.getLeftOf(1),
      hole1Top: obsts.getHoleTop(0, screenHeight),
      hole2Top: obsts.getHoleTop(1, screenHeight),
    })
  ) {
    clearInterval(gravity);
    gameOver();
  }
};

const gameOver = () => {
  player.stopJumping();
  player.destroyJumping();
  obsts.pause();

  if (isMusicOn) {
    bgMusic.stop();
    hitSound.play();
  }

  // Ends the pull with the Ship's centre on the Event Horizon.
  playfield.style.setProperty("--pull", `${screenHeight - player.getTop() - player.height / 2}px`);
  endRun(
    playfield,
    player.isAtEventHorizon(screenHeight) ? "eventHorizon" : "crash",
    saveRun,
    showGameOver,
  );
};

const saveRun = () => {
  recordRun(scoreSystem, obsts.score);
  showGlobalLeaderboard(syncCloudBest(obsts.score));
};

const showGameOver = () => {
  overlay.classList.add("isGameOver");
  overlay.classList.remove("hidden");
  guardGameOver($(".screen") as HTMLElement);
  playBtn.focus();

  offerSignInHint().catch((error) => console.warn("Sign-in hint unavailable.", error));
};

document.addEventListener("DOMContentLoaded", () => {
  if (new URLSearchParams(window.location.search).get("mode") === "3d") {
    import("./game3d/start-game-3d")
      .then((mod) => mod.default())
      .catch((error) => console.error("Failed to start 3D mode.", error));
    return;
  }

  // Initialize the game!
  init();
  // Also does the first cloud sync.
  showProfilePanel().catch((error) => console.warn("Sign-in unavailable.", error));
});
