const wrongPassword =
  "Wrong email or password. If you used Google before, use Sign in with Google.";
const otherMethod = "That email already has a Player. Use the sign-in method you used before.";

const reasons: Record<string, string> = {
  "auth/wrong-password": wrongPassword,
  "auth/invalid-credential": wrongPassword,
  "auth/email-already-in-use": otherMethod,
  "auth/credential-already-in-use": otherMethod,
  "auth/account-exists-with-different-credential": otherMethod,
  "auth/popup-closed-by-user": "Sign-in cancelled.",
  "auth/cancelled-popup-request": "Sign-in cancelled.",
  "auth/popup-blocked": "Popup blocked. Allow popups for this site and try again.",
  "auth/invalid-email": "That email address is not valid.",
  "auth/weak-password": "Password needs at least 6 characters.",
  "auth/password-does-not-meet-requirements": "Password is too weak.",
  "auth/network-request-failed": "No connection. Try again when online.",
};

export default function signInErrorMessage(error: unknown): string {
  const code = (error as { code?: string } | null)?.code ?? "";
  return `${reasons[code] ?? "Sign-in failed. Try again later."} Your Scores are still on this device.`;
}
