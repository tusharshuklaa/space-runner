import { type Auth, signInAnonymously, type User } from "firebase/auth";
import { doc, type Firestore, runTransaction, serverTimestamp } from "firebase/firestore/lite";
import publishLeaderboardEntry from "./publish-leaderboard-entry";

// Overlapping first saves must share one sign-in, or each creates its own Guest.
const signingIn = new WeakMap<Auth, Promise<User>>();

const currentOrGuest = (auth: Auth) => {
  let user = signingIn.get(auth);
  if (!user) {
    user = auth
      .authStateReady()
      .then(async () => auth.currentUser ?? (await signInAnonymously(auth)).user)
      .finally(() => signingIn.delete(auth));
    signingIn.set(auth, user);
  }
  return user;
};

// Saves to the signed-in identity, creating a Guest one if there is none. Returns the stored best.
export default async function savePersonalBest(
  auth: Auth,
  db: Firestore,
  best: number,
): Promise<number> {
  const user = await currentOrGuest(auth);
  const profile = doc(db, "players", user.uid);

  const save = () =>
    runTransaction(db, async (transaction) => {
      const stored: number = (await transaction.get(profile)).data()?.personalBest ?? 0;
      if (best <= stored) return stored;

      // merge keeps Profile fields this write does not own.
      transaction.set(
        profile,
        { personalBest: best, updatedAt: serverTimestamp() },
        { merge: true },
      );
      return best;
    });

  // A higher save landing mid-transaction makes the rules reject this one; reading again settles it.
  const stored = await save().catch((error) => {
    if (error.code !== "permission-denied") throw error;
    return save();
  });
  // Runs even without a new best, so a publish that failed earlier is repaired.
  await publishLeaderboardEntry(db, user);
  return stored;
}
