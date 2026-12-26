import type { User } from "firebase/auth";
import {
  collection,
  doc,
  type Firestore,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore/lite";

// Publishes the stored Personal Best under the Player's public ID. Guests are never published.
export default async function publishLeaderboardEntry(db: Firestore, user: User): Promise<void> {
  if (user.isAnonymous) return;
  const profile = doc(db, "players", user.uid);

  const publish = () =>
    runTransaction(db, async (transaction) => {
      const data = (await transaction.get(profile)).data();
      if (!data) return;

      // An auto ID is random and works without a secure context.
      const publicId: string = data.publicId ?? doc(collection(db, "leaderboard")).id;
      const entry = doc(db, "leaderboard", publicId);
      const published: number = (await transaction.get(entry)).data()?.score ?? 0;

      // The rules require the ID, its private owner record and the Profile to agree.
      if (!data.publicId) {
        transaction.update(profile, { publicId, updatedAt: serverTimestamp() });
        transaction.set(doc(db, "publicIds", publicId), { uid: user.uid });
      }
      if (data.personalBest > published) {
        transaction.set(entry, { score: data.personalBest, updatedAt: serverTimestamp() });
      }
    });

  // Another device writing mid-transaction makes the rules reject this one; reading again settles it.
  return publish().catch((error) => {
    if (error.code !== "permission-denied") throw error;
    return publish();
  });
}
