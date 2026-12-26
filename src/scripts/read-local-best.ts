import { __LEADERBOARD_KEY__, __MAX_SCORE__ } from "./constants";

export default function readLocalBest(): number {
  try {
    const entries: unknown = JSON.parse(localStorage.getItem(__LEADERBOARD_KEY__) ?? "[]");
    if (!Array.isArray(entries)) return 0;

    const scores = entries
      .flatMap((entry): unknown[] => Object.values(entry ?? {}))
      .filter(
        (score): score is number =>
          Number.isInteger(score) && (score as number) > 0 && (score as number) <= __MAX_SCORE__,
      );
    return Math.max(0, ...scores);
  } catch {
    return 0;
  }
}
