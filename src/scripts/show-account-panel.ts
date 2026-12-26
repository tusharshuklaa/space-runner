import loadCloud from "./load-cloud";
import readLocalBest from "./read-local-best";
import showGlobalLeaderboard from "./show-global-leaderboard";
import signInErrorMessage from "./sign-in-error-message";
import { $ } from "./util";

// Binds once. Stays hidden when Firebase is not configured.
export default async function showAccountPanel(): Promise<void> {
  const cloud = await loadCloud();
  if (!cloud) return;

  const chip = $("#accountChip") as HTMLElement;
  const options = $("#signInOptions") as HTMLElement;
  const status = $("#accountStatus") as HTMLElement;
  const google = $("#googleSignIn") as HTMLButtonElement;
  const form = $("#emailSignIn") as HTMLFormElement;
  const email = $("#signInEmail") as HTMLInputElement;
  const password = $("#signInPassword") as HTMLInputElement;
  const submit = $("#emailSubmit") as HTMLButtonElement;
  const hint = $("#signInHint") as HTMLElement;
  let busy = false;

  const render = () => {
    const user = cloud.auth.currentUser;
    const isPlayer = user !== null && !user.isAnonymous;
    const identity = user?.email ?? user?.providerData[0]?.email ?? "signed in";

    chip.textContent = isPlayer ? `Player: ${identity}` : user ? "Guest" : "Guest, connecting...";
    options.classList.toggle("hidden", isPlayer);
    google.disabled = submit.disabled = busy || !user;
    if (isPlayer) hint.classList.add("hidden");
  };

  const upgrade = async (trigger: HTMLButtonElement, signIn: () => Promise<number>) => {
    busy = true;
    status.textContent = "Signing in...";
    let failed = false;
    try {
      // Called before any await, so the popup opens from the click.
      const pending = signIn();
      render();
      const best = await pending;
      status.textContent = best ? `Signed in. Personal Best: ${best}.` : "Signed in.";
      form.reset();
    } catch (error) {
      console.warn("Sign-in did not complete.", error);
      failed = cloud.auth.currentUser?.isAnonymous !== false;
      status.textContent = failed
        ? signInErrorMessage(error)
        : "Signed in. Your Personal Best will sync after your next Run.";
    }
    busy = false;
    render();
    // Signing in publishes the Personal Best; refresh a board that is already on screen.
    if (!failed && !($("#globalBoard") as HTMLElement).classList.contains("hidden")) {
      showGlobalLeaderboard(Promise.resolve());
    }
    if (failed) trigger.focus();
    status.scrollIntoView({ block: "nearest" });
  };

  google.addEventListener("click", () => {
    upgrade(google, () => cloud.upgradeWithGoogle(readLocalBest()));
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    upgrade(submit, () => cloud.upgradeWithEmail(email.value, password.value, readLocalBest()));
  });

  ($("#openSignIn") as HTMLElement).addEventListener("click", (event) => {
    // Keeps this click from reaching anything behind the modal.
    event.stopPropagation();
    hint.classList.add("hidden");
    if (!($("#settingsModal") as HTMLElement).classList.contains("lsil")) {
      ($("#toggleSettings") as HTMLElement).click();
    }
    google.focus();
  });
  for (const id of ["#dismissSignInHint", "#startGameBtn"]) {
    ($(id) as HTMLElement).addEventListener("click", () => hint.classList.add("hidden"));
  }

  ($("#account") as HTMLElement).classList.remove("hidden");
  render();
  cloud.watchUser(render);
}
