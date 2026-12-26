import { initializeApp } from "firebase/app";
import { connectAuthEmulator, getAuth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore } from "firebase/firestore/lite";
import type { firebaseConfig } from "../firebase-config";
import savePersonalBest from "./save-personal-best";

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
  };
}
