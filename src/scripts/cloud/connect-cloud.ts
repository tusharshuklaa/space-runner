import { type FirebaseError, initializeApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaV3Provider } from "firebase/app-check";
import {
  connectAuthEmulator,
  EmailAuthProvider,
  GoogleAuthProvider,
  getAuth,
  linkWithCredential,
  linkWithPopup,
  onIdTokenChanged,
  sendEmailVerification,
  type User,
  updateProfile,
} from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore/lite";
import type { firebaseConfig } from "../firebase-config";
import deletePlayer from "./delete-player";
import fetchLeaderboard from "./fetch-leaderboard";
import publishLeaderboardEntry from "./publish-leaderboard-entry";
import requestPasswordReset from "./request-password-reset";
import savePersonalBest from "./save-personal-best";
import signOutPlayer from "./sign-out-player";
import upgradeGuest from "./upgrade-guest";

// For new Players only, so older shorter passwords still sign in.
const NEW_PASSWORD_LENGTH = 8;

export default function connectCloud(
  config: typeof firebaseConfig,
  appName?: string,
  timeoutMs = 10_000,
) {
  const app = initializeApp(config, appName);
  const emulated = config.projectId.startsWith("demo-");
  // Before Auth and Firestore, so their first requests already carry a token.
  if (config.appCheckSiteKey && !emulated) {
    initializeAppCheck(app, {
      provider: new ReCaptchaV3Provider(config.appCheckSiteKey),
      isTokenAutoRefreshEnabled: true,
    });
  }
  const auth = getAuth(app);
  const db = getFirestore(app);

  if (emulated) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
  }

  return {
    auth,
    db,
    savePersonalBest: (best: number) => savePersonalBest(auth, db, best),
    fetchLeaderboard: () => fetchLeaderboard(db),
    setDisplayName: async (value: string) => {
      const user = auth.currentUser;
      const displayName = value.trim();
      if (!user || user.isAnonymous) throw new Error("Sign in before setting a public name.");
      if (!displayName || Array.from(displayName).length > 32) {
        throw new Error("Choose a public name from 1 to 32 characters.");
      }
      await updateProfile(user, { displayName });
      await publishLeaderboardEntry(db, user);
    },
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
        timeoutMs,
      ),
    upgradeWithEmail: (email: string, password: string, localBest: number) => {
      const credential = EmailAuthProvider.credential(email, password);
      return upgradeGuest(
        auth,
        db,
        async (guest) => {
          // Too short to create a Player, so go straight to signing in to an existing one.
          if (password.length < NEW_PASSWORD_LENGTH) {
            throw { code: "auth/email-already-in-use" };
          }
          await linkWithCredential(guest, credential);
          await sendEmailVerification(guest).catch((error) =>
            console.warn("Verification email not sent; it can be resent.", error),
          );
        },
        () => credential,
        localBest,
        timeoutMs,
      );
    },
    resendVerification: () => sendEmailVerification(auth.currentUser!),
    requestPasswordReset: (email: string) => requestPasswordReset(auth, email),
    signOutPlayer: () => signOutPlayer(auth),
    deletePlayer: (password: string) => deletePlayer(auth, db, password, timeoutMs),
  };
}
