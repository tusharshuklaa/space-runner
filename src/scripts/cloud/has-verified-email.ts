import type { User } from "firebase/auth";

// The rules read the token, which keeps saying "unverified" until it is fetched again.
export default async function hasVerifiedEmail(user: User): Promise<boolean> {
  if ((await user.getIdTokenResult()).claims.email_verified) return true;
  await user.reload();
  if (!user.emailVerified) return false;
  await user.getIdToken(true);
  return true;
}
