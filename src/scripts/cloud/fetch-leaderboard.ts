import {
  collection,
  type Firestore,
  getDocs,
  limit,
  orderBy,
  query,
} from "firebase/firestore/lite";
import isScore from "../is-score";

// Firestore breaks ties by document ID, so refreshes never shuffle equal Scores.
export default async function fetchLeaderboard(db: Firestore) {
  const top = query(collection(db, "leaderboard"), orderBy("score", "desc"), limit(10));

  return (await getDocs(top)).docs
    .map((entry) => ({
      id: entry.id,
      displayName: entry.data().displayName as string,
      score: entry.data().score as number,
    }))
    .filter(({ displayName, score }) => isScore(score) && Boolean(displayName?.trim()));
}
