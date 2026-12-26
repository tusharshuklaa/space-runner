import { type FirebaseError, initializeApp } from "firebase/app";
import {
  connectAuthEmulator,
  EmailAuthProvider,
  GoogleAuthProvider,
  getAuth,
  linkWithCredential,
  linkWithPopup,
  onIdTokenChanged,
  type User,
} from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore/lite";
import type { firebaseConfig } from "../firebase-config";
import fetchLeaderboard from "./fetch-leaderboard";
import savePersonalBest from "./save-personal-best";
import upgradeGuest from "./upgrade-guest";

export default function connectCloud(config: typeof firebaseConfig, appName?: string) {
  const app = initializeApp(config, appName);
  const auth = getAuth(app);
  const db = getFirestore(app);

  if (config.projectId.startsWith("demo-")) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }

  return {
    auth,
    db,
    savePersonalBest: (best: number) => savePersonalBest(auth, db, best),
    fetchLeaderboard: () => fetchLeaderboard(db),
    // Fires on sign-in and also on linking, which onAuthStateChanged misses.
    watchUser: (onUser: (user: User | null) => void) => onIdTokenChanged(auth, onUser),
    upgradeWithGoogle: (localBest: number) =>
      upgradeGuest(
        auth,
        db,
        (guest) => linkWithPopup(guest, new GoogleAuthProvider()),
        // Reuses the popup's answer, so an existing Player needs no second popup.
        (error) => GoogleAuthProvider.credentialFromError(error as FirebaseError),
        localBest,
      ),
    upgradeWithEmail: (email: string, password: string, localBest: number) => {
      const credential = EmailAuthProvider.credential(email, password);
      return upgradeGuest(
        auth,
        db,
        (guest) => linkWithCredential(guest, credential),
        () => credential,
        localBest,
      );
    },
  };
}
