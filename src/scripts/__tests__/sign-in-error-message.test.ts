import { describe, expect, test } from "bun:test";
import signInErrorMessage from "../sign-in-error-message";

describe("signInErrorMessage", () => {
  test("says why sign-in failed and that local Scores are safe", () => {
    for (const [code, reason] of [
      ["auth/email-already-in-use", "already has a Player"],
      ["auth/credential-already-in-use", "already has a Player"],
      ["auth/popup-closed-by-user", "cancelled"],
      ["auth/popup-blocked", "Allow popups"],
      ["auth/weak-password", "6 characters"],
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
