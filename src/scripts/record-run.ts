import type Score from "./Score";
import showGameOverInfo from "./show-game-over-info";

// Shown first: saving raises the best, and fails when storage is full.
export default function recordRun(scores: Score, score: number): void {
  showGameOverInfo(score, scores.best);
  scores.save(score);
}
