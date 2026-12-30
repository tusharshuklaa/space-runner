import { doc, type Firestore, runTransaction, serverTimestamp } from "firebase/firestore/lite";
import retryIfDenied from "./retry-if-denied";

// One transaction, so the rules never see a Player left with half their records.
export default async function deletePlayerData(db: Firestore, uid: string): Promise<void> {
  const profile = doc(db, "players", uid);

  await retryIfDenied(() =>
    runTransaction(db, async (transaction) => {
      const data = (await transaction.get(profile)).data();
      if (data?.publicId) {
        transaction.delete(doc(db, "leaderboard", data.publicId));
        transaction.delete(doc(db, "publicIds", data.publicId));
      }
      if (data) transaction.delete(profile);
      transaction.set(doc(db, "deletedPlayers", uid), { deletedAt: serverTimestamp() });
    }),
  );
}
