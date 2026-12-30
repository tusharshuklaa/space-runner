import { __SIGN_IN_HINT_KEY__ } from "./constants";

// True only the first time; recorded at once so the hint never repeats.
export default function claimSignInHint(): boolean {
  if (localStorage.getItem(__SIGN_IN_HINT_KEY__)) return false;
  localStorage.setItem(__SIGN_IN_HINT_KEY__, "true");
  return true;
}
