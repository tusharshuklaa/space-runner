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
  click() {
    this.dispatchEvent(new Event("click"));
  }
  focus() {}
  scrollIntoView() {}
  reset() {}
}

type Load = NonNullable<Parameters<typeof showProfilePanel>[0]>;

const guest = { isAnonymous: true, email: null, providerData: [] };
const player = { isAnonymous: false, email: "ace@example.com", providerData: [] };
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
  const cloud = {
    auth: { currentUser: user },
    savePersonalBest,
    watchUser: () => () => {},
    upgradeWithEmail: async (): Promise<number> => 0,
  };
  return { cloud, load: (async () => cloud) as unknown as Load };
};
const submit = async () => {
  el("#emailSignIn").dispatchEvent(new Event("submit"));
  await Bun.sleep(0);
};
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
  });

  test("shows a signed-in Player their cloud Personal Best", async () => {
    await showProfilePanel(fakeCloud(player, async () => 120).load);

    expect(chip()).toBe("Player: ace@example.com");
    expect(best()).toBe("Personal Best: 120");
    expect(el("#signInOptions").classList.contains("hidden")).toBe(true);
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

  test("shows the merged Personal Best after signing in", async () => {
    const { cloud, load } = fakeCloud(guest, async () => 30);
    cloud.upgradeWithEmail = async () => {
      cloud.auth.currentUser = player;
      return 90;
    };
    await showProfilePanel(load);

    await submit();

    expect(status()).toBe("Signed in.");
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
});
