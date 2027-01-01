import pendingBest from "./cloud/pending-best";
import { __LEADERBOARD_KEY__, __LOCAL_NAME_KEY__ } from "./constants";
import readLocalBoard from "./read-local-board";
import { $, getReadableDate, getSortedScore } from "./util";

const readOrCreateGuestName = (): string => {
  try {
    const existing = localStorage.getItem(__LOCAL_NAME_KEY__)?.trim();
    if (existing) return existing;
  } catch {}
  const generated = `Guest-${Math.floor(Math.random() * 1_000_000)
    .toString()
    .padStart(6, "0")}`;
  try {
    localStorage.setItem(__LOCAL_NAME_KEY__, generated);
  } catch {}
  return generated;
};

export default class Score {
  private topScores: Array<ITopScore>;
  private lowestScore: number;
  private localName: string | null;

  constructor() {
    this.topScores = [];
    this.lowestScore = 0;
    this.localName = null;
  }

  get best(): number {
    return this.topScores.length ? Object.values(this.topScores[0])[0] : 0;
  }

  setLocalName(name: string | null): void {
    this.localName = name?.trim() || null;
    this.updateLeaderboard();
  }

  updateLeaderboard(): void {
    const topScoreElem = $("#tScore") as HTMLElement;
    const leaderboard = $("#leaderboard") as HTMLElement;

    const scores: Array<ITopScore> = this.topScores?.length ? this.topScores : readLocalBoard();

    if (scores.length) {
      // Sorting array in descending order
      this.topScores = getSortedScore(scores);
      this.lowestScore = Object.values(this.topScores[this.topScores.length - 1])[0];

      const name = this.localName ?? readOrCreateGuestName();
      const rows = this.topScores.map((_score) => {
        const timestamp = Number(Object.keys(_score)[0]);
        const scoreVal = Object.values(_score)[0];
        const row = document.createElement("li");
        row.className = "lbScore";
        const nameEl = document.createElement("span");
        nameEl.className = "lbName";
        nameEl.textContent = name;
        nameEl.title = name;
        const scoreEl = document.createElement("span");
        scoreEl.textContent = `${scoreVal}`;
        const dateEl = document.createElement("span");
        dateEl.className = "lbDate";
        dateEl.textContent = getReadableDate(timestamp);
        row.append(nameEl, scoreEl, dateEl);
        return row;
      });

      leaderboard.replaceChildren(...rows);
    } else {
      leaderboard.replaceChildren();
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
