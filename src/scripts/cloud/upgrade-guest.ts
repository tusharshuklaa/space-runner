import { type Auth, type AuthCredential, signInWithCredential, type User } from "firebase/auth";
import type { Firestore } from "firebase/firestore/lite";
import savePersonalBest from "./save-personal-best";

const TAKEN = ["auth/email-already-in-use", "auth/credential-already-in-use"];

// `link` must be the first await, so a popup still counts as opened by the click.
export default async function upgradeGuest(
  auth: Auth,
  db: Firestore,
  link: (guest: User) => Promise<unknown>,
  existing: (error: unknown) => AuthCredential | null,
  localBest: number,
): Promise<number> {
  const user = auth.currentUser;
  if (!user) throw new Error("No Guest to upgrade yet.");

  let best = localBest;
  // A Player who signs in again only merges.
  if (user.isAnonymous) {
    try {
      await link(user);
      // The rules read the sign-in provider from the token, which may still say anonymous.
      await user.getIdToken(true);
    } catch (error) {
      const taken = TAKEN.includes((error as { code?: string }).code ?? "");
      const credential = taken ? existing(error) : null;
      if (!credential) throw error;

      // The rules hide the Guest's Profile after the switch, so read it now.
      // shortcut: if the merge below fails, a Guest best above the local board is lost; persist it if seen.
      best = await savePersonalBest(auth, db, localBest);
      await signInWithCredential(auth, credential);
    }
  }
  return savePersonalBest(auth, db, best);
}
