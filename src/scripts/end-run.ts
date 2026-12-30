import isBoostKey from "./is-boost-key";

type DeathCause = "crash" | "eventHorizon";

// Lengths of the death animations in motion.css.
const deathMs = { crash: 600, eventHorizon: 280 };
const reducedMs = 190;
const skipFromMs = 190;

// Saves the Run, then plays the death on `stage` and calls `showGameOver` exactly once.
export default function endRun(
  stage: HTMLElement,
  cause: DeathCause,
  save: () => void,
  showGameOver: () => void,
): void {
  const deathClass = cause === "crash" ? "isCrashing" : "isSwallowing";

  const finish = () => {
    clearTimeout(skipTimer);
    clearTimeout(endTimer);
    document.removeEventListener("click", finish);
    document.removeEventListener("keydown", skipOnKey);
    stage.classList.remove(deathClass);
    stage.classList.add("isSwallowed");
    showGameOver();
  };

  const skipOnKey = (e: KeyboardEvent) => {
    if (e.repeat || !(isBoostKey(e) || e.key === "Escape")) return;
    // Focus moves to Play Again now, and must not take this key press with it.
    e.preventDefault();
    finish();
  };

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const endTimer = setTimeout(finish, reducedMotion ? reducedMs : deathMs[cause]);
  // A panic Boost must not hide what ended the Run.
  const skipTimer = setTimeout(() => {
    document.addEventListener("click", finish);
    document.addEventListener("keydown", skipOnKey);
  }, skipFromMs);

  stage.classList.add(deathClass);
  // Last, so a failed save still reaches game over.
  save();
}
