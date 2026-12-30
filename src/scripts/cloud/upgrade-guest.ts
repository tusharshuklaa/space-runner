import { type Auth, type AuthCredential, signInWithCredential, type User } from "firebase/auth";
import type { Firestore } from "firebase/firestore/lite";
import withTimeout from "../with-timeout";
import pendingBest from "./pending-best";
import savePersonalBest from "./save-personal-best";

const TAKEN = ["auth/email-already-in-use", "auth/credential-already-in-use"];

// `link` must be the first await, so a popup still counts as opened by the click.
export default async function upgradeGuest(
  auth: Auth,
  db: Firestore,
  link: (guest: User) => Promise<unknown>,
  credentialForExistingPlayer: (error: unknown) => AuthCredential | null,
  localBest: number,
  timeoutMs: number,
): Promise<number> {
  const user = auth.currentUser;
  if (!user) throw new Error("No Guest to upgrade yet.");
  // A hung Firestore must not leave the sign-in waiting for ever.
  const save = () => withTimeout(savePersonalBest(auth, db, localBest), timeoutMs);

  // A Player who signs in again only merges.
  if (user.isAnonymous) {
    try {
      await link(user);
      // The rules read the sign-in provider from the token, which may still say anonymous.
      await user.getIdToken(true);
    } catch (error) {
      const taken = TAKEN.includes((error as { code?: string }).code ?? "");
      const credential = taken ? credentialForExistingPlayer(error) : null;
      if (!credential) throw error;

      // The rules hide the Guest's Profile after the switch, so hold its best on this device.
      pendingBest.keep(await save());
      await signInWithCredential(auth, credential);
    }
  }
  return save();
}
