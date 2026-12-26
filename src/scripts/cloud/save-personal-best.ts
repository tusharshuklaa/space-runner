import { type Auth, signInAnonymously, type User } from "firebase/auth";
import { doc, type Firestore, runTransaction, serverTimestamp } from "firebase/firestore/lite";
import pendingBest from "./pending-best";
import publishLeaderboardEntry from "./publish-leaderboard-entry";
import retryIfDenied from "./retry-if-denied";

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
  const wanted = Math.max(best, pendingBest.read());

  const stored = await retryIfDenied(() =>
    runTransaction(db, async (transaction) => {
      const current: number = (await transaction.get(profile)).data()?.personalBest ?? 0;
      if (wanted <= current) return current;

      // merge keeps Profile fields this write does not own.
      transaction.set(
        profile,
        { personalBest: wanted, updatedAt: serverTimestamp() },
        { merge: true },
      );
      return wanted;
    }),
  );
  // A Guest's Profile is left behind on switching Player, so only a Player's save settles it.
  if (!user.isAnonymous) pendingBest.settle(stored);
  // Runs even without a new best, so a publish that failed earlier is repaired.
  await publishLeaderboardEntry(db, user);
  return stored;
}
