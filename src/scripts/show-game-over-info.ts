import { $ } from "./util";

// `best` is the device's best from before this Run was saved.
export default function showGameOverInfo(score: number, best: number): void {
  const bestLine = $("#bestLine") as HTMLElement;
  const playBtn = $("#startGameBtn") as HTMLElement;
  const isNewBest = score > best;

  ($("#startInfo") as HTMLElement).classList.add("hidden");
  ($("#gameOverInfo") as HTMLElement).classList.remove("hidden");
  ($("#lastScore") as HTMLElement).textContent = `${score}`;
  bestLine.classList.toggle("isNewBest", isNewBest);
  bestLine.textContent = isNewBest ? "New Best" : `Best ${best}`;
  playBtn.textContent = "Play Again";
  // Focus lands on this button after a Run, so the result is read out with it.
  playBtn.setAttribute("aria-describedby", "gameOverInfo");
}
