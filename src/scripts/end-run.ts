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
    document.removeEventListener("keydown", skipOnEscape);
    stage.classList.remove(deathClass);
    stage.classList.add("isSwallowed");
    showGameOver();
  };

  // Boost does not skip: players still press it as the Run ends.
  const skipOnEscape = (e: KeyboardEvent) => {
    if (e.key === "Escape") finish();
  };

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const endTimer = setTimeout(finish, reducedMotion ? reducedMs : deathMs[cause]);
  // Even a skip must not hide what ended the Run.
  const skipTimer = setTimeout(
    () => document.addEventListener("keydown", skipOnEscape),
    skipFromMs,
  );

  stage.classList.add(deathClass);
  // Last, so a failed save still reaches game over.
  save();
}
