const reasons: Record<string, string> = {
  "auth/wrong-password": "Wrong password. Nothing was deleted.",
  "auth/invalid-credential": "Wrong password. Nothing was deleted.",
  "auth/user-mismatch": "That is a different Google account. Nothing was deleted.",
  "auth/popup-closed-by-user": "Cancelled. Nothing was deleted.",
  "auth/cancelled-popup-request": "Cancelled. Nothing was deleted.",
  "auth/popup-blocked": "Allow popups for this site and try again. Nothing was deleted.",
  "auth/too-many-requests": "Too many tries. Wait a while. Nothing was deleted.",
  "auth/network-request-failed": "No connection. Nothing was deleted.",
  "cloud/account-kept": "Your data is deleted, your account is not. Delete again to finish.",
  "cloud/timeout": "The cloud is not answering. Delete again to make sure.",
};

export default function deleteErrorMessage(error: unknown): string {
  const code = (error as { code?: string } | null)?.code ?? "";
  return reasons[code] ?? "Deletion failed. Try again later.";
}
