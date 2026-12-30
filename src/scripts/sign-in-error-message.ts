const wrongPassword =
  "Wrong email or password. New Players need 8 characters. Used Google before? Use it.";
const otherMethod = "That email already has a Player. Use the sign-in method you used before.";

const reasons: Record<string, string> = {
  "auth/wrong-password": wrongPassword,
  "auth/invalid-credential": wrongPassword,
  // Also what a too short password for a new Player ends in.
  "auth/user-not-found": wrongPassword,
  "auth/email-already-in-use": otherMethod,
  "auth/credential-already-in-use": otherMethod,
  "auth/account-exists-with-different-credential": otherMethod,
  "auth/popup-closed-by-user": "Sign-in cancelled.",
  "auth/cancelled-popup-request": "Sign-in cancelled.",
  "auth/popup-blocked": "Popup blocked. Allow popups for this site and try again.",
  "auth/invalid-email": "That email address is not valid.",
  "auth/weak-password": "Password needs at least 8 characters.",
  "auth/password-does-not-meet-requirements": "Password is too weak.",
  "auth/network-request-failed": "No connection. Try again when online.",
  "cloud/timeout": "The cloud is not answering. Try again later.",
};

export default function signInErrorMessage(error: unknown): string {
  const code = (error as { code?: string } | null)?.code ?? "";
  return `${reasons[code] ?? "Sign-in failed. Try again later."} Your Scores are still on this device.`;
}
