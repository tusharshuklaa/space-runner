import type connectCloud from "./cloud/connect-cloud";
import { firebaseConfig } from "./firebase-config";
import loadCloud from "./load-cloud";
import readLocalBest from "./read-local-best";
import showGlobalLeaderboard from "./show-global-leaderboard";
import signInErrorMessage from "./sign-in-error-message";
import { $ } from "./util";

type Cloud = ReturnType<typeof connectCloud>;

// Binds once and does the first cloud sync. Stays hidden when Firebase is not configured.
export default async function showProfilePanel(
  load: (() => Promise<Cloud | null>) | null = firebaseConfig.projectId ? loadCloud : null,
): Promise<void> {
  if (!load) return;

  const chip = $("#profileChip") as HTMLElement;
  const best = $("#profileBest") as HTMLElement;
  const options = $("#signInOptions") as HTMLElement;
  const status = $("#profileStatus") as HTMLElement;
  const google = $("#googleSignIn") as HTMLButtonElement;
  const form = $("#emailSignIn") as HTMLFormElement;
  const email = $("#signInEmail") as HTMLInputElement;
  const password = $("#signInPassword") as HTMLInputElement;
  const submit = $("#emailSubmit") as HTMLButtonElement;
  const hint = $("#signInHint") as HTMLElement;
  const modal = $("#settingsModal") as HTMLElement;
  const toggle = $("#toggleSettings") as HTMLElement;
  let cloud: Cloud | undefined;
  let personalBest: number | undefined;
  let busy = false;
  let offline = false;
  // Only the newest sync may draw, so a late answer never replaces a sign-in result.
  let latest = 0;

  const describeUser = (user: Cloud["auth"]["currentUser"] | undefined) => {
    if (!user) return offline ? "Guest, offline" : "Guest, connecting...";
    if (user.isAnonymous) return "Guest";
    return `Player: ${user.email ?? user.providerData[0]?.email ?? "signed in"}`;
  };

  const render = () => {
    const user = cloud?.auth.currentUser;
    const isPlayer = user?.isAnonymous === false;

    chip.textContent = describeUser(user);
    best.textContent = isPlayer ? `Personal Best: ${personalBest ?? "-"}` : "";
    options.classList.toggle("hidden", isPlayer);
    google.disabled = submit.disabled = busy || !user;
    if (isPlayer) hint.classList.add("hidden");
  };

  const sync = async () => {
    if (busy) return;
    const run = ++latest;
    offline = false;
    render();
    try {
      if (!cloud) {
        const connected = (await load())!;
        if (!cloud) {
          cloud = connected;
          cloud.watchUser(render);
        }
      }
      // Signs in a Guest if there is none, and returns the stored Personal Best.
      const stored = await cloud.savePersonalBest(readLocalBest());
      if (run !== latest) return;
      personalBest = stored;
      status.textContent = "";
    } catch (error) {
      if (run !== latest) return;
      console.warn("Cloud sync failed; scores stay on this device.", error);
      offline = true;
      status.textContent = "Cannot reach the cloud. Reopen Settings to try again.";
    }
    render();
  };

  const upgrade = async (trigger: HTMLButtonElement, signIn: () => Promise<number>) => {
    busy = true;
    latest++;
    offline = false;
    personalBest = undefined;
    status.textContent = "Signing in...";
    let failed = false;
    try {
      // Called before any await, so the popup opens from the click.
      const pending = signIn();
      render();
      personalBest = await pending;
      status.textContent = "Signed in.";
      form.reset();
    } catch (error) {
      console.warn("Sign-in did not complete.", error);
      failed = cloud?.auth.currentUser?.isAnonymous !== false;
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

  // Sign-in buttons stay disabled until `cloud` has a user.
  google.addEventListener("click", () => {
    upgrade(google, () => cloud!.upgradeWithGoogle(readLocalBest()));
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    upgrade(submit, () => cloud!.upgradeWithEmail(email.value, password.value, readLocalBest()));
  });

  // Capture runs before app.ts stops the event, while the modal is still closed.
  toggle.addEventListener(
    "click",
    () => {
      if (!modal.classList.contains("lsil")) sync();
    },
    { capture: true },
  );
  window.addEventListener("online", () => sync());

  ($("#openSignIn") as HTMLElement).addEventListener("click", (event) => {
    // Keeps this click from reaching anything behind the modal.
    event.stopPropagation();
    hint.classList.add("hidden");
    if (!modal.classList.contains("lsil")) toggle.click();
    google.focus();
  });
  for (const id of ["#dismissSignInHint", "#startGameBtn"]) {
    ($(id) as HTMLElement).addEventListener("click", () => hint.classList.add("hidden"));
  }

  // Shown before the cloud loads, so nothing in Settings moves later.
  ($("#profile") as HTMLElement).classList.remove("hidden");
  return sync();
}
