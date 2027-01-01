import { type User, updateProfile } from "firebase/auth";
import {
  collection,
  doc,
  type Firestore,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore/lite";
import hasVerifiedEmail from "./has-verified-email";
import retryIfDenied from "./retry-if-denied";

const validDisplayName = (name: string) => Boolean(name) && Array.from(name).length <= 32;

// Publishes the stored Personal Best and chosen public name under the Player's random ID.
export default async function publishLeaderboardEntry(db: Firestore, user: User): Promise<void> {
  const googleName = user.providerData.find(
    ({ providerId }) => providerId === "google.com",
  )?.displayName;
  const source = user.displayName ?? googleName ?? "";
  let displayName = source.trim();
  // An anonymous profile only has a display name after the Guest opts in from Settings.
  if (user.isAnonymous && !validDisplayName(displayName)) return;
  if (!validDisplayName(displayName)) {
    displayName = `Runner-${doc(collection(db, "leaderboard")).id.slice(0, 6)}`;
  }
  if (user.displayName !== displayName) {
    await updateProfile(user, { displayName });
  }
  if (!user.isAnonymous && !(await hasVerifiedEmail(user))) return;
  const profile = doc(db, "players", user.uid);

  return retryIfDenied(() =>
    runTransaction(db, async (transaction) => {
      const data = (await transaction.get(profile)).data();
      if (!data) return;

      // An auto ID is random and works without a secure context.
      const publicId: string = data.publicId ?? doc(collection(db, "leaderboard")).id;
      const entry = doc(db, "leaderboard", publicId);
      const publishedEntry = (await transaction.get(entry)).data();
      const published: number = publishedEntry?.score ?? 0;

      // The rules require the ID, its private owner record and the Profile to agree.
      if (!data.publicId) {
        transaction.update(profile, { publicId, updatedAt: serverTimestamp() });
        transaction.set(doc(db, "publicIds", publicId), { uid: user.uid });
      }
      if (
        data.personalBest > 0 &&
        (data.personalBest > published ||
          (data.personalBest === published && publishedEntry?.displayName !== displayName))
      ) {
        transaction.set(entry, {
          displayName,
          score: data.personalBest,
          updatedAt: serverTimestamp(),
        });
      }
    }),
  );
}
