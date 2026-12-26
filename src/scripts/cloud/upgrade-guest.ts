import type { Auth, User } from "firebase/auth";
import type { Firestore } from "firebase/firestore/lite";
import savePersonalBest from "./save-personal-best";

// `link` must be the first await, so a popup still counts as opened by the click.
export default async function upgradeGuest(
  auth: Auth,
  db: Firestore,
  link: (guest: User) => Promise<unknown>,
  localBest: number,
): Promise<number> {
  const user = auth.currentUser;
  if (!user) throw new Error("No Guest to upgrade yet.");

  // A repeated upgrade only merges.
  if (user.isAnonymous) await link(user);
  return savePersonalBest(auth, db, localBest);
}
