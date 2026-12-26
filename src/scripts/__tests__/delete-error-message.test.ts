import { describe, expect, test } from "bun:test";
import deleteErrorMessage from "../delete-error-message";

describe("deleteErrorMessage", () => {
  test("says what is and is not deleted", () => {
    for (const [code, expected] of [
      ["auth/invalid-credential", "Wrong password. Nothing was deleted."],
      ["auth/wrong-password", "Wrong password. Nothing was deleted."],
      ["auth/user-mismatch", "That is a different Google account. Nothing was deleted."],
      ["auth/popup-closed-by-user", "Cancelled. Nothing was deleted."],
      ["auth/popup-blocked", "Allow popups for this site and try again. Nothing was deleted."],
      ["cloud/account-kept", "Your data is deleted, your account is not. Delete again to finish."],
      ["cloud/timeout", "The cloud is not answering. Delete again to make sure."],
      ["something-new", "Deletion failed. Try again later."],
    ]) {
      expect(deleteErrorMessage({ code })).toBe(expected);
    }
    expect(deleteErrorMessage(null)).toBe("Deletion failed. Try again later.");
  });
});
