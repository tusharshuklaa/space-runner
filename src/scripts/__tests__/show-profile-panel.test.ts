import { beforeEach, describe, expect, test } from "bun:test";
import showProfilePanel from "../show-profile-panel";

class FakeElement extends EventTarget {
  textContent = "";
  disabled = false;
  value = "";
  private classes = new Set<string>();
  classList = {
    add: (name: string) => this.classes.add(name),
    remove: (name: string) => this.classes.delete(name),
    contains: (name: string) => this.classes.has(name),
    toggle: (name: string, on: boolean) =>
      on ? this.classes.add(name) : this.classes.delete(name),
  };
  attributes = new Map<string, string>();
  getAttribute(name: string) {
    return this.attributes.get(name) ?? null;
  }
  click() {
    this.dispatchEvent(new Event("click"));
  }
  required = false;
  focus() {}
  scrollIntoView() {}
  reportValidity() {
    return this.value !== "";
  }
  reset() {}
}

type Load = NonNullable<Parameters<typeof showProfilePanel>[0]>;

const guest = { isAnonymous: true, email: null, providerData: [] };
const player = {
  isAnonymous: false,
  email: "ace@example.com",
  emailVerified: true,
  displayName: "Ace Pilot",
  providerData: [{ providerId: "password" }],
};
const unverified = { ...player, emailVerified: false };
const googlePlayer = {
  ...player,
  displayName: "Nova Pilot",
  providerData: [{ providerId: "google.com" }],
};
const offline = () => Promise.reject(new Error("offline"));

let elements: Map<string, FakeElement>;
let online: EventTarget;
const el = (selector: string) => {
  const found = elements.get(selector) ?? new FakeElement();
  elements.set(selector, found);
  return found;
};

beforeEach(() => {
  elements = new Map();
  online = new EventTarget();
  el("#profile").classList.add("hidden");
  el("#globalBoard").classList.add("hidden");
  Object.assign(globalThis, {
    window: online,
    document: { querySelectorAll: (selector: string) => [el(selector)] },
    localStorage: { getItem: () => null },
  });
});

const fakeCloud = (user: object | null, savePersonalBest: () => Promise<number>) => {
  const calls: string[] = [];
  const cloud = {
    auth: { currentUser: user },
    savePersonalBest,
    watchUser: () => () => {},
    upgradeWithEmail: async (): Promise<number> => 0,
    upgradeWithGoogle: async (): Promise<number> => 0,
    setDisplayName: async (name: string): Promise<void> => {
      calls.push(`name ${name.trim()}`);
      if (cloud.auth.currentUser) {
        cloud.auth.currentUser = {
          ...cloud.auth.currentUser,
          displayName: name.trim(),
        };
      }
    },
    resendVerification: async (): Promise<void> => {
      calls.push("resend");
    },
    requestPasswordReset: async (email: string): Promise<void> => {
      calls.push(`reset ${email}`);
    },
    signOutPlayer: async (): Promise<void> => {
      calls.push("sign out");
      cloud.auth.currentUser = null;
      cloud.savePersonalBest = async () => {
        cloud.auth.currentUser = guest;
        return 0;
      };
    },
    deletePlayer: async (password: string): Promise<void> => {
      calls.push(`delete ${password}`);
      await cloud.signOutPlayer();
    },
  };
  return { cloud, calls, load: (async () => cloud) as unknown as Load };
};
const press = async (selector: string, type = "click") => {
  el(selector).dispatchEvent(new Event(type));
  await Bun.sleep(0);
};
const submit = () => press("#emailSignIn", "submit");
const hidden = (selector: string) => el(selector).classList.contains("hidden");
const chip = () => el("#profileChip").textContent;
const best = () => el("#profileBest").textContent;
const status = () => el("#profileStatus").textContent;

describe("showProfilePanel", () => {
  test("stays hidden when there is no cloud", async () => {
    await showProfilePanel(null);

    expect(el("#profile").classList.contains("hidden")).toBe(true);
  });

  test("takes its place at once, before the cloud answers", () => {
    showProfilePanel(() => new Promise(() => {}));

    expect(el("#profile").classList.contains("hidden")).toBe(false);
    expect(chip()).toBe("Guest, connecting...");
    expect(el("#googleSignIn").disabled).toBe(true);
  });

  test("offers sign-in to a Guest without showing a Personal Best", async () => {
    await showProfilePanel(fakeCloud(guest, async () => 70).load);

    expect(chip()).toBe("Guest");
    expect(best()).toBe("");
    expect(el("#googleSignIn").disabled).toBe(false);
    expect(el("#signInOptions").classList.contains("hidden")).toBe(false);
    expect(el("#publicNameHelp").textContent).toContain(
      "opts your Guest into the global Leaderboard",
    );
  });

  test("lets a Guest opt into the public Leaderboard with a chosen name", async () => {
    const { calls, load } = fakeCloud(guest, async () => 70);
    await showProfilePanel(load);

    expect(hidden("#playerOptions")).toBe(false);
    expect(el("#signOut").disabled).toBe(true);
    el("#displayName").value = "  Star Pilot  ";

    await press("#saveDisplayName");

    expect(calls).toEqual(["name Star Pilot"]);
    expect(el("#displayName").value).toBe("Star Pilot");
    expect(status()).toBe("Public name saved.");
  });

  test("shows a signed-in Player their cloud Personal Best", async () => {
    await showProfilePanel(fakeCloud(player, async () => 120).load);

    expect(chip()).toBe("Player: ace@example.com");
    expect(best()).toBe("Personal Best: 120");
    expect(el("#displayName").value).toBe("Ace Pilot");
    expect(el("#signInOptions").classList.contains("hidden")).toBe(true);
    expect(el("#publicNameHelp").textContent).toContain(
      "Your public name appears on the global Leaderboard",
    );
  });

  test("shows Google Players that their profile name is public and editable", async () => {
    const { cloud, load } = fakeCloud(guest, async () => 0);
    cloud.upgradeWithGoogle = async () => {
      cloud.auth.currentUser = googlePlayer;
      return 40;
    };
    await showProfilePanel(load);

    await press("#googleSignIn");

    expect(el("#displayName").value).toBe("Nova Pilot");
    expect(status()).toContain("Google profile name appears publicly");
    expect(status()).toContain("change it in Settings");
  });

  test("saves a trimmed public name for a Player", async () => {
    const { calls, load } = fakeCloud(player, async () => 120);
    await showProfilePanel(load);
    el("#displayName").value = "  Star Pilot  ";

    await press("#saveDisplayName");

    expect(calls).toEqual(["name Star Pilot"]);
    expect(el("#displayName").value).toBe("Star Pilot");
    expect(status()).toBe("Public name saved.");
  });

  test("shows an error when the cloud is unreachable, and retries once online", async () => {
    let reachable = false;
    const { load } = fakeCloud(guest, async () => 0);
    await showProfilePanel(() => (reachable ? load() : offline()));

    expect(chip()).toBe("Guest, offline");
    expect(status()).toStartWith("Cannot reach the cloud.");

    reachable = true;
    online.dispatchEvent(new Event("online"));
    await Bun.sleep(0);

    expect(chip()).toBe("Guest");
    expect(status()).toBe("");
  });

  test("retries a failed Guest sign-in when Settings opens", async () => {
    const { cloud, load } = fakeCloud(null, offline);
    await showProfilePanel(load);
    expect(chip()).toBe("Guest, offline");

    cloud.savePersonalBest = async () => {
      cloud.auth.currentUser = guest;
      return 0;
    };
    el("#toggleSettings").click();
    await Bun.sleep(0);

    expect(chip()).toBe("Guest");
  });

  test("does not sync again when the gear closes Settings", async () => {
    let syncs = 0;
    await showProfilePanel(fakeCloud(guest, async () => ++syncs).load);

    el("#toggleSettings").attributes.set("aria-expanded", "true");
    el("#toggleSettings").click();
    await Bun.sleep(0);

    expect(syncs).toBe(1);
  });

  test("shows the merged Personal Best after signing in", async () => {
    const { cloud, load } = fakeCloud(guest, async () => 30);
    cloud.upgradeWithEmail = async () => {
      cloud.auth.currentUser = player;
      return 90;
    };
    await showProfilePanel(load);

    await submit();

    expect(status()).toBe(
      "Signed in. Your public name appears on the Leaderboard; change it in Settings.",
    );
    expect(best()).toBe("Personal Best: 90");
  });

  test("keeps the Guest and says why when sign-in fails", async () => {
    const { cloud, load } = fakeCloud(guest, async () => 30);
    cloud.upgradeWithEmail = () => Promise.reject({ code: "auth/invalid-email" });
    await showProfilePanel(load);

    await submit();

    expect(chip()).toBe("Guest");
    expect(status()).toStartWith("That email address is not valid.");
  });

  test("promises a later sync when only the save after sign-in fails", async () => {
    const { cloud, load } = fakeCloud(guest, async () => 30);
    cloud.upgradeWithEmail = () => {
      cloud.auth.currentUser = player;
      return offline();
    };
    await showProfilePanel(load);

    await submit();

    expect(status()).toBe("Signed in. Your Personal Best will sync after your next Run.");
    expect(best()).toBe("Personal Best: -");
  });

  test("gives the controls back when the cloud hangs during sign-in", async () => {
    const { cloud, load } = fakeCloud(guest, async () => 30);
    cloud.upgradeWithEmail = () => Promise.reject({ code: "cloud/timeout" });
    await showProfilePanel(load);

    await submit();

    expect(status()).toStartWith("The cloud is not answering.");
    expect(el("#emailSubmit").disabled).toBe(false);
    expect(el("#googleSignIn").disabled).toBe(false);
  });

  test("tells an unverified Player why their Score is not public", async () => {
    const { cloud, load } = fakeCloud(guest, async () => 30);
    cloud.upgradeWithEmail = async () => {
      cloud.auth.currentUser = unverified;
      return 30;
    };
    await showProfilePanel(load);

    await submit();

    expect(hidden("#verifyEmail")).toBe(false);
    expect(status()).toBe("Signed in. Verify your email to make your Score public.");
  });

  test("offers no verification to a verified Player", async () => {
    await showProfilePanel(fakeCloud(player, async () => 30).load);

    expect(hidden("#playerOptions")).toBe(false);
    expect(hidden("#verifyEmail")).toBe(true);
  });

  test("resends the verification email", async () => {
    const { load, calls } = fakeCloud(unverified, async () => 30);
    await showProfilePanel(load);

    await press("#resendVerification");

    expect(calls).toEqual(["resend"]);
    expect(status()).toBe("Verification email sent. Check your inbox.");
  });

  test("checks for verification when asked", async () => {
    const { cloud, load } = fakeCloud(unverified, async () => 30);
    await showProfilePanel(load);

    await press("#checkVerified");
    expect(status()).toStartWith("Not verified yet.");

    cloud.savePersonalBest = async () => {
      cloud.auth.currentUser = player;
      return 30;
    };
    await press("#checkVerified");

    expect(status()).toStartWith("Email verified.");
    expect(hidden("#verifyEmail")).toBe(true);
  });

  test("signing out leaves Guest name opt-in without Player account actions", async () => {
    const { load, calls } = fakeCloud(player, async () => 120);
    await showProfilePanel(load);

    await press("#signOut");

    expect(calls).toEqual(["sign out"]);
    expect(chip()).toBe("Guest");
    expect(best()).toBe("");
    expect(hidden("#playerOptions")).toBe(false);
    expect(hidden("#signOut")).toBe(true);
    expect(status()).toBe("Signed out. You are a Guest now.");
  });

  test("asks before deleting, and can be cancelled", async () => {
    const { load, calls } = fakeCloud(player, async () => 120);
    el("#deleteForm").classList.add("hidden");
    await showProfilePanel(load);

    await press("#deleteAccount");
    expect(hidden("#deleteForm")).toBe(false);
    expect(el("#deletePassword").required).toBe(true);

    await press("#cancelDelete");
    expect(hidden("#deleteForm")).toBe(true);
    expect(calls).toEqual([]);
  });

  test("deletes the Player once confirmed with their password", async () => {
    const { load, calls } = fakeCloud(player, async () => 120);
    await showProfilePanel(load);
    await press("#deleteAccount");
    el("#deletePassword").value = "hunter22";

    await press("#deleteForm", "submit");

    expect(calls).toEqual(["delete hunter22", "sign out"]);
    expect(chip()).toBe("Guest");
    expect(best()).toBe("");
    expect(status()).toBe("Your account and data are deleted. You are a Guest now.");
  });

  test("asks a Google Player for no password", async () => {
    await showProfilePanel(fakeCloud(googlePlayer, async () => 120).load);

    await press("#deleteAccount");

    expect(el("#deletePassword").required).toBe(false);
    expect(hidden("#deletePasswordField")).toBe(true);
  });

  test("keeps the Player and the confirm step when deletion fails", async () => {
    const { cloud, load } = fakeCloud(player, async () => 120);
    cloud.deletePlayer = () => Promise.reject({ code: "auth/invalid-credential" });
    el("#deleteForm").classList.add("hidden");
    await showProfilePanel(load);
    await press("#deleteAccount");

    await press("#deleteForm", "submit");

    expect(status()).toBe("Wrong password. Nothing was deleted.");
    expect(hidden("#deleteForm")).toBe(false);
    expect(el("#confirmDelete").disabled).toBe(false);
  });

  test("points a half-deleted Player back to deletion", async () => {
    await showProfilePanel(
      fakeCloud(player, () => Promise.reject({ code: "permission-denied" })).load,
    );

    expect(status()).toContain("Delete account");
  });

  test("answers a forgotten password without saying whether the account exists", async () => {
    const { load, calls } = fakeCloud(guest, async () => 0);
    await showProfilePanel(load);

    await press("#forgotPassword");
    expect(calls).toEqual([]);

    el("#signInEmail").value = "ace@example.com";
    await press("#forgotPassword");

    expect(calls).toEqual(["reset ace@example.com"]);
    expect(status()).toBe("If that email has a password account, a reset link is on its way.");
  });

  test("notifies local name changes on load, save, and sign-out", async () => {
    const seen: (string | null)[] = [];
    const { load } = fakeCloud(player, async () => 120);

    await showProfilePanel(load, (name) => seen.push(name));
    el("#displayName").value = "Star Pilot";
    await press("#saveDisplayName");
    await press("#signOut");

    expect(seen).toEqual(["Ace Pilot", "Star Pilot", null]);
  });
});
