import { type Auth, signOut } from "firebase/auth";
import forgetPlayer from "./forget-player";

export default async function signOutPlayer(auth: Auth): Promise<void> {
  // Forgotten first, so no sync can hand the old Scores to the next Guest.
  forgetPlayer();
  await signOut(auth);
}
