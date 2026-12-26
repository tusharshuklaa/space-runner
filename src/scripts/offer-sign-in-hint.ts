import claimSignInHint from "./claim-sign-in-hint";
import loadCloud from "./load-cloud";
import { $ } from "./util";

// The hint sits inside #overlay, so it is never visible during a Run.
export default async function offerSignInHint(): Promise<void> {
  const cloud = await loadCloud();
  const isPlayer = cloud?.auth.currentUser?.isAnonymous === false;
  if (!cloud || isPlayer || ($("#overlay") as HTMLElement).classList.contains("hidden")) return;

  if (claimSignInHint()) ($("#signInHint") as HTMLElement).classList.remove("hidden");
}
