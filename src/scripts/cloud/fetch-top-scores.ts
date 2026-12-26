import {
  collection,
  type Firestore,
  getDocs,
  limit,
  orderBy,
  query,
} from "firebase/firestore/lite";
import { __MAX_SCORE__ } from "../constants";

// Firestore breaks ties by document ID, so refreshes never shuffle equal Scores.
export default async function fetchTopScores(db: Firestore) {
  const top = query(collection(db, "leaderboard"), orderBy("score", "desc"), limit(10));

  return (await getDocs(top)).docs
    .map((entry) => ({ id: entry.id, score: entry.data().score as number }))
    .filter(({ score }) => Number.isInteger(score) && score > 0 && score <= __MAX_SCORE__);
}
