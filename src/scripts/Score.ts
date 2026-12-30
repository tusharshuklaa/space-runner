import pendingBest from "./cloud/pending-best";
import { __LEADERBOARD_KEY__ } from "./constants";
import readLocalBoard from "./read-local-board";
import { $, getReadableDate, getSortedScore } from "./util";

export default class Score {
  private topScores: Array<ITopScore>;
  private lowestScore: number;

  constructor() {
    this.topScores = [];
    this.lowestScore = 0;
  }

  get best(): number {
    return this.topScores.length ? Object.values(this.topScores[0])[0] : 0;
  }

  updateLeaderboard(): void {
    const topScoreElem = $("#tScore") as HTMLElement;
    const leaderboard = $("#leaderboard") as HTMLElement;

    const scores: Array<ITopScore> = this.topScores?.length ? this.topScores : readLocalBoard();

    if (scores.length) {
      // Sorting array in descending order
      this.topScores = getSortedScore(scores);
      this.lowestScore = Object.values(this.topScores[this.topScores.length - 1])[0];

      const listItems = this.topScores.reduce((acc, _score) => {
        const timestamp = Number(Object.keys(_score)[0]);
        const scoreVal = Object.values(_score)[0];
        const date = getReadableDate(timestamp);
        acc = `${acc}<li class="lbScore"><span>${scoreVal}</span><span class="lbDate">${date}</span></li>`;
        return acc;
      }, "");

      leaderboard.innerHTML = listItems;
    } else {
      leaderboard.innerHTML = "";
      this.lowestScore = 0;
    }
    topScoreElem.textContent = `${this.best}`;
  }

  resetLeaderBoard(): void {
    localStorage.removeItem(__LEADERBOARD_KEY__);
    this.topScores = [];
    setTimeout(() => {
      this.updateLeaderboard();
    }, 100);
  }

  save(score: number): void {
    // A Run below the top five is not on the board, so hold it in case the cloud save fails.
    pendingBest.keep(score);
    if (
      !Number.isNaN(score) &&
      (this.topScores.length < 5 || (score > this.lowestScore && this.lowestScore !== 0)) &&
      score !== 0
    ) {
      const scoreObj: ITopScore = {
        [`${Date.now()}`]: score,
      };
      this.topScores.push(scoreObj);
      const sortedScores = getSortedScore(this.topScores);
      // Keeping only top 5 scores
      this.topScores = sortedScores.slice(0, 5);
      localStorage.setItem(__LEADERBOARD_KEY__, JSON.stringify(this.topScores));
      this.updateLeaderboard();
    }
  }
}
