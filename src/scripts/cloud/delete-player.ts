import {
  type Auth,
  deleteUser,
  EmailAuthProvider,
  GoogleAuthProvider,
  reauthenticateWithCredential,
  reauthenticateWithPopup,
} from "firebase/auth";
import type { Firestore } from "firebase/firestore/lite";
import withTimeout from "../with-timeout";
import deletePlayerData from "./delete-player-data";
import forgetPlayer from "./forget-player";

// `password` is ignored for a Google Player, who confirms in a popup instead.
export default async function deletePlayer(
  auth: Auth,
  db: Firestore,
  password: string,
  timeoutMs: number,
): Promise<void> {
  const user = auth.currentUser;
  if (!user || user.isAnonymous) throw new Error("No Player to delete.");

  // A fresh sign-in first, so removing the account is not refused once the data has gone.
  // It must be the first await, so a popup still counts as opened by the click.
  const emailAccount = user.providerData.find((provider) => provider.providerId === "password");
  if (emailAccount) {
    const email = user.email ?? emailAccount.email!;
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(email, password));
  } else {
    await reauthenticateWithPopup(user, new GoogleAuthProvider());
  }

  await withTimeout(deletePlayerData(db, user.uid), timeoutMs);
  forgetPlayer();
  await deleteUser(user).catch((error) => {
    console.warn("Data deleted but the account remains.", error);
    throw Object.assign(new Error("Account kept"), { code: "cloud/account-kept" });
  });
}
