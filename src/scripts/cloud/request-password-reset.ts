import { type Auth, sendPasswordResetEmail } from "firebase/auth";

// Without enumeration protection Firebase names unknown emails; never pass that on.
export default async function requestPasswordReset(auth: Auth, email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email).catch((error) => {
    if (error?.code !== "auth/user-not-found") throw error;
  });
}
