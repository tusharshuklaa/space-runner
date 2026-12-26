import { describe, expect, test } from "bun:test";
import signInErrorMessage from "../sign-in-error-message";

describe("signInErrorMessage", () => {
  test("says why sign-in failed and that local Scores are safe", () => {
    for (const [code, reason] of [
      ["auth/wrong-password", "Wrong email or password"],
      ["auth/invalid-credential", "Wrong email or password"],
      ["auth/email-already-in-use", "method you used before"],
      ["auth/credential-already-in-use", "method you used before"],
      ["auth/account-exists-with-different-credential", "method you used before"],
      ["auth/popup-closed-by-user", "cancelled"],
      ["auth/popup-blocked", "Allow popups"],
      ["auth/weak-password", "8 characters"],
      ["auth/user-not-found", "Wrong email or password"],
      ["cloud/timeout", "not answering"],
      ["auth/network-request-failed", "No connection"],
      ["auth/something-new", "Sign-in failed"],
    ]) {
      const message = signInErrorMessage({ code });

      expect(message).toContain(reason);
      expect(message).toContain("Your Scores are still on this device.");
    }
    expect(signInErrorMessage(null)).toContain("Sign-in failed");
  });
});
