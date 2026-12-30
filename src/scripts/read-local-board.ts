import { __LEADERBOARD_KEY__ } from "./constants";
import isScore from "./is-score";

// Storage is editable, so only entries holding a plausible Score come back.
export default function readLocalBoard(): ITopScore[] {
  try {
    const entries: unknown = JSON.parse(localStorage.getItem(__LEADERBOARD_KEY__) ?? "[]");
    if (!Array.isArray(entries)) return [];

    return entries.filter((entry): entry is ITopScore => isScore(Object.values(entry ?? {})[0]));
  } catch {
    return [];
  }
}
