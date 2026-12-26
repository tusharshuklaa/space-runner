import type { User } from "firebase/auth";
import {
  collection,
  doc,
  type Firestore,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore/lite";
import hasVerifiedEmail from "./has-verified-email";
import retryIfDenied from "./retry-if-denied";

// Publishes the stored Personal Best under the Player's public ID. Guests and unverified emails are
// never published.
export default async function publishLeaderboardEntry(db: Firestore, user: User): Promise<void> {
  if (user.isAnonymous || !(await hasVerifiedEmail(user))) return;
  const profile = doc(db, "players", user.uid);

  return retryIfDenied(() =>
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
    }),
  );
}
