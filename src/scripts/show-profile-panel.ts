import type connectCloud from "./cloud/connect-cloud";
import deleteErrorMessage from "./delete-error-message";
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
  onNameChange?: (name: string | null) => void,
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
  const toggle = $("#toggleSettings") as HTMLElement;
  const forgot = $("#forgotPassword") as HTMLButtonElement;
  const playerOptions = $("#playerOptions") as HTMLElement;
  const verifyNotice = $("#verifyEmail") as HTMLElement;
  const checkVerified = $("#checkVerified") as HTMLButtonElement;
  const displayName = $("#displayName") as HTMLInputElement;
  const publicNameHelp = $("#publicNameHelp") as HTMLElement;
  const saveDisplayName = $("#saveDisplayName") as HTMLButtonElement;
  const resend = $("#resendVerification") as HTMLButtonElement;
  const signOut = $("#signOut") as HTMLButtonElement;
  const askDelete = $("#deleteAccount") as HTMLButtonElement;
  const deleteForm = $("#deleteForm") as HTMLFormElement;
  const deletePasswordField = $("#deletePasswordField") as HTMLElement;
  const deletePassword = $("#deletePassword") as HTMLInputElement;
  const confirmDelete = $("#confirmDelete") as HTMLButtonElement;
  const cancelDelete = $("#cancelDelete") as HTMLButtonElement;
  const needUser = [
    google,
    submit,
    forgot,
    checkVerified,
    saveDisplayName,
    resend,
    signOut,
    askDelete,
    confirmDelete,
  ];
  const playerOnly = [checkVerified, resend, signOut, askDelete, confirmDelete];
  let cloud: Cloud | undefined;
  let personalBest: number | undefined;
  let renderedUser: Cloud["auth"]["currentUser"] | undefined;
  let lastLocalName: string | null = null;
  let busy = false;
  let offline = false;
  // Only the newest sync may draw, so a late answer never replaces a sign-in result.
  let latest = 0;

  const describeUser = (user: Cloud["auth"]["currentUser"] | undefined) => {
    if (!user) return offline ? "Guest, offline" : "Guest, connecting...";
    if (user.isAnonymous) return "Guest";
    return `Player: ${user.email ?? user.providerData[0]?.email ?? "signed in"}`;
  };

  const closeDelete = () => {
    deleteForm.classList.add("hidden");
    askDelete.classList.remove("hidden");
    deleteForm.reset();
  };

  const render = () => {
    const user = cloud?.auth.currentUser;
    const isPlayer = user?.isAnonymous === false;

    if (user !== renderedUser) {
      displayName.value = user?.displayName ?? "";
      renderedUser = user;
    }
    const nextLocalName = user?.displayName?.trim() || null;
    if (nextLocalName !== lastLocalName) {
      lastLocalName = nextLocalName;
      onNameChange?.(nextLocalName);
    }
    chip.textContent = describeUser(user);
    best.textContent = isPlayer ? `Personal Best: ${personalBest ?? "-"}` : "";
    options.classList.toggle("hidden", isPlayer);
    playerOptions.classList.toggle("hidden", !user);
    verifyNotice.classList.toggle("hidden", !isPlayer || user.emailVerified);
    publicNameHelp.textContent = isPlayer
      ? [
          "Your public name appears on the global Leaderboard.",
          "Google profile name appears publicly first; email Players get a generated nickname.",
          "Change it here any time.",
        ].join(" ")
      : [
          "Saving a public name opts your Guest into the global Leaderboard.",
          "Your cloud Personal Best appears under this name; your email stays private.",
        ].join(" ");
    for (const button of needUser) button.disabled = busy || !user;
    for (const button of playerOnly) button.disabled = busy || !isPlayer;
    signOut.classList.toggle("hidden", !isPlayer);
    askDelete.classList.toggle("hidden", !isPlayer);
    if (isPlayer) hint.classList.add("hidden");
    else closeDelete();
  };

  // Shows `done` once the cloud has answered; false when it did not.
  const sync = async (done = "") => {
    if (busy) return false;
    const run = ++latest;
    offline = false;
    render();
    let synced = false;
    try {
      if (!cloud) {
        const connected = (await load())!;
        if (!cloud) {
          cloud = connected;
          cloud.watchUser(render);
        }
      }
      // Signs in a Guest if there is none, and returns the stored Personal Best.
      const stored = await cloud.savePersonalBest(0);
      if (run !== latest) return false;
      personalBest = stored;
      status.textContent = done;
      synced = true;
    } catch (error) {
      if (run !== latest) return false;
      console.warn("Cloud sync failed; scores stay on this device.", error);
      offline = true;
      // The rules refuse every save from an account whose data was deleted.
      const refused =
        (error as { code?: string } | null)?.code === "permission-denied" &&
        cloud?.auth.currentUser?.isAnonymous === false;
      status.textContent = refused
        ? "The cloud refused to save. If you were deleting this account, press Delete account."
        : "Cannot reach the cloud. Reopen Settings to try again.";
    }
    render();
    return synced;
  };

  // Signing in, verifying and deleting all change what a board already on screen should show.
  const refreshBoard = () => {
    if (!($("#globalBoard") as HTMLElement).classList.contains("hidden")) {
      showGlobalLeaderboard(Promise.resolve());
    }
  };

  // One account action with the buttons off. `action` must start any popup before it awaits.
  const act = async (
    trigger: HTMLButtonElement,
    working: string,
    action: () => Promise<string>,
    explain: (error: unknown) => string,
  ) => {
    busy = true;
    latest++;
    offline = false;
    status.textContent = working;
    let message = "";
    let done = false;
    try {
      const pending = action();
      render();
      message = await pending;
      done = true;
    } catch (error) {
      console.warn("Account action did not complete.", error);
      message = explain(error);
    }
    busy = false;
    status.textContent = message;
    render();
    if (!done) trigger.focus();
    status.scrollIntoView({ block: "nearest" });
    return done;
  };

  const upgrade = async (trigger: HTMLButtonElement, signIn: () => Promise<number>) => {
    personalBest = undefined;
    await act(
      trigger,
      "Signing in...",
      async () => {
        personalBest = await signIn();
        form.reset();
        const user = cloud!.auth.currentUser;
        if (!user?.emailVerified) {
          return "Signed in. Verify your email to make your Score public.";
        }
        return user.providerData.some(({ providerId }) => providerId === "google.com")
          ? "Google profile name appears publicly on the Leaderboard; change it in Settings."
          : "Signed in. Your public name appears on the Leaderboard; change it in Settings.";
      },
      (error) =>
        cloud?.auth.currentUser?.isAnonymous === false
          ? "Signed in. Your Personal Best will sync after your next Run."
          : signInErrorMessage(error),
    );
    if (cloud?.auth.currentUser?.isAnonymous === false) refreshBoard();
  };

  // Leaving a Player, by signing out or deleting, starts a fresh Guest.
  const leave = async (
    trigger: HTMLButtonElement,
    working: string,
    action: () => Promise<void>,
    left: string,
    explain: (error: unknown) => string,
  ) => {
    const done = await act(
      trigger,
      working,
      async () => {
        await action();
        personalBest = undefined;
        form.reset();
        return left;
      },
      explain,
    );
    if (!done) return;
    refreshBoard();
    await sync(left);
  };

  // Sign-in buttons stay disabled until `cloud` has a user.
  google.addEventListener("click", () => {
    upgrade(google, () => cloud!.upgradeWithGoogle(readLocalBest()));
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    upgrade(submit, () => cloud!.upgradeWithEmail(email.value, password.value, readLocalBest()));
  });

  saveDisplayName.addEventListener("click", () => {
    act(
      saveDisplayName,
      "Saving public name...",
      async () => {
        await cloud!.setDisplayName(displayName.value);
        displayName.value = cloud!.auth.currentUser?.displayName ?? displayName.value.trim();
        refreshBoard();
        return "Public name saved.";
      },
      (error) =>
        error instanceof Error && error.message.startsWith("Choose a public name")
          ? error.message
          : "Could not save public name. Try again.",
    );
  });

  forgot.addEventListener("click", () => {
    if (!email.reportValidity()) return;
    act(
      forgot,
      "Sending...",
      async () => {
        await cloud!.requestPasswordReset(email.value);
        return "If that email has a password account, a reset link is on its way.";
      },
      () => "Could not send the reset email. Try again later.",
    );
  });
  resend.addEventListener("click", () => {
    act(
      resend,
      "Sending...",
      async () => {
        await cloud!.resendVerification();
        return "Verification email sent. Check your inbox.";
      },
      () => "Could not send the email. Wait a while and try again.",
    );
  });
  checkVerified.addEventListener("click", async () => {
    status.textContent = "Checking...";
    if (!(await sync())) return;
    if (!cloud!.auth.currentUser?.emailVerified) {
      status.textContent = "Not verified yet. Open the link in the email, then check again.";
      return;
    }
    status.textContent = "Email verified. Your best Score is public from now on.";
    refreshBoard();
  });

  signOut.addEventListener("click", () => {
    leave(
      signOut,
      "Signing out...",
      () => cloud!.signOutPlayer(),
      "Signed out. You are a Guest now.",
      () => "Could not sign out. Try again.",
    );
  });

  askDelete.addEventListener("click", () => {
    const hasPassword = cloud!.auth.currentUser!.providerData.some(
      (provider) => provider.providerId === "password",
    );
    deletePasswordField.classList.toggle("hidden", !hasPassword);
    deletePassword.required = hasPassword;
    askDelete.classList.add("hidden");
    deleteForm.classList.remove("hidden");
    (hasPassword ? deletePassword : confirmDelete).focus();
  });
  cancelDelete.addEventListener("click", () => {
    closeDelete();
    askDelete.focus();
  });
  deleteForm.addEventListener("submit", (event) => {
    event.preventDefault();
    leave(
      confirmDelete,
      "Deleting...",
      () => cloud!.deletePlayer(deletePassword.value),
      "Your account and data are deleted. You are a Guest now.",
      deleteErrorMessage,
    );
  });

  // Capture runs before app.ts opens the modal.
  toggle.addEventListener(
    "click",
    () => {
      if (toggle.getAttribute("aria-expanded") !== "true") sync();
    },
    { capture: true },
  );
  window.addEventListener("online", () => sync());

  ($("#openSignIn") as HTMLElement).addEventListener("click", (event) => {
    // Keeps this click from reaching anything behind the modal.
    event.stopPropagation();
    hint.classList.add("hidden");
    if (toggle.getAttribute("aria-expanded") !== "true") toggle.click();
    google.focus();
  });
  for (const id of ["#dismissSignInHint", "#startGameBtn"]) {
    ($(id) as HTMLElement).addEventListener("click", () => hint.classList.add("hidden"));
  }

  // Shown before the cloud loads, so nothing in Settings moves later.
  ($("#profile") as HTMLElement).classList.remove("hidden");
  await sync();
}
