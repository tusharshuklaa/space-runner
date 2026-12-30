import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { deleteApp, type FirebaseApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  linkWithCredential,
  signInAnonymously,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { connectFirestoreEmulator, terminate } from "firebase/firestore/lite";
import connectCloud from "../connect-cloud";
import upgradeGuest from "../upgrade-guest";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const config = {
  apiKey: "demo-key",
  authDomain: "demo-space-runner.firebaseapp.com",
  projectId: "demo-space-runner",
  appId: "demo-app",
};

describe.skipIf(!emulated)("upgrading a Guest to a Player", () => {
  const apps: FirebaseApp[] = [];
  const servers: ReturnType<typeof Bun.serve>[] = [];
  const storage = new Map<string, string>();
  let count = 0;

  beforeEach(() => {
    storage.clear();
    Object.assign(globalThis, {
      localStorage: {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => {
          storage.set(key, value);
        },
        removeItem: (key: string) => {
          storage.delete(key);
        },
      },
    });
  });

  // Emulator accounts outlive a test run unless every identity is unique.
  const unique = () => `${Date.now()}-${count++}`;
  const openBrowser = () => {
    const cloud = connectCloud(config, `upgrade-${unique()}`);
    apps.push(cloud.auth.app);
    return cloud;
  };
  // The popup needs a real browser, so Google uses the emulator's fake credential.
  const signInWithGoogle = (
    cloud: ReturnType<typeof connectCloud>,
    sub: string,
    localBest: number,
    email = `${sub}@example.com`,
  ) => {
    const credential = GoogleAuthProvider.credential(
      JSON.stringify({ sub, email, email_verified: true }),
    );
    return upgradeGuest(
      cloud.auth,
      cloud.db,
      (guest) => linkWithCredential(guest, credential),
      () => credential,
      localBest,
      10_000,
    );
  };

  afterAll(async () => {
    for (const server of servers) server.stop(true);
    await Promise.all(apps.map(deleteApp));
  });

  test("linking email keeps the Guest's UID and Personal Best", async () => {
    const cloud = openBrowser();
    await cloud.savePersonalBest(60);
    const uid = cloud.auth.currentUser?.uid;

    const best = await cloud.upgradeWithEmail(`${unique()}@example.com`, "hunter22", 40);

    expect(best).toBe(60);
    expect(cloud.auth.currentUser?.uid).toBe(uid);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(false);
    expect(await cloud.savePersonalBest(0)).toBe(60);
  });

  test("a password under 8 characters creates no Player", async () => {
    const cloud = openBrowser();
    await cloud.savePersonalBest(60);
    const uid = cloud.auth.currentUser?.uid;

    await expect(cloud.upgradeWithEmail(`${unique()}@example.com`, "seven77", 60)).rejects.toThrow(
      "auth/",
    );

    expect(cloud.auth.currentUser?.uid).toBe(uid);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(true);
    expect(await cloud.savePersonalBest(0)).toBe(60);
  });

  test("an existing Player with a shorter password can still sign in", async () => {
    const email = `${unique()}@example.com`;
    const owner = openBrowser();
    await createUserWithEmailAndPassword(owner.auth, email, "six666");
    await owner.savePersonalBest(80);
    const cloud = openBrowser();
    await cloud.savePersonalBest(0);

    expect(await cloud.upgradeWithEmail(email, "six666", 0)).toBe(80);
    expect(cloud.auth.currentUser?.uid).toBe(owner.auth.currentUser?.uid);
  });

  // A Firestore that accepts requests and never answers them.
  const openHungBrowser = () => {
    const silent = Bun.serve({ port: 0, fetch: () => new Promise<Response>(() => {}) });
    servers.push(silent);
    const cloud = connectCloud(config, `upgrade-${unique()}`, 200);
    apps.push(cloud.auth.app);
    connectFirestoreEmulator(cloud.db, "127.0.0.1", silent.port!);
    return cloud;
  };

  test("a hung cloud ends signing in to a Player, keeping the Guest and pending best", async () => {
    const player = await existingPlayer(50);
    const cloud = openHungBrowser();
    await signInAnonymously(cloud.auth);
    storage.set("tsSRPB", "130");

    await expect(cloud.upgradeWithEmail(player.email, "hunter22", 90)).rejects.toMatchObject({
      code: "cloud/timeout",
    });

    expect(cloud.auth.currentUser?.isAnonymous).toBe(true);
    expect(storage.get("tsSRPB")).toBe("130");
  });

  test("a hung cloud ends the save after creating a Player", async () => {
    const cloud = openHungBrowser();
    await signInAnonymously(cloud.auth);
    storage.set("tsSRPB", "130");

    await expect(
      cloud.upgradeWithEmail(`${unique()}@example.com`, "hunter22", 90),
    ).rejects.toMatchObject({ code: "cloud/timeout" });

    expect(cloud.auth.currentUser?.isAnonymous).toBe(false);
    expect(storage.get("tsSRPB")).toBe("130");
  });

  test("linking Google keeps the UID and raises the cloud Personal Best", async () => {
    const cloud = openBrowser();
    await cloud.savePersonalBest(30);
    const uid = cloud.auth.currentUser?.uid;

    const best = await signInWithGoogle(cloud, unique(), 90);

    expect(best).toBe(90);
    expect(cloud.auth.currentUser?.uid).toBe(uid);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(false);
    expect(await cloud.savePersonalBest(0)).toBe(90);
  });

  test("repeating an upgrade neither lowers nor duplicates the Profile", async () => {
    const cloud = openBrowser();
    const sub = unique();
    await cloud.savePersonalBest(50);
    const uid = cloud.auth.currentUser?.uid;
    await signInWithGoogle(cloud, sub, 70);

    expect(await signInWithGoogle(cloud, sub, 20)).toBe(70);
    expect(cloud.auth.currentUser?.uid).toBe(uid);
    expect(cloud.auth.currentUser?.providerData.length).toBe(1);
  });

  // A Player created on another device, with this cloud Personal Best.
  const existingPlayer = async (best: number) => {
    const email = `${unique()}@example.com`;
    const owner = openBrowser();
    await owner.savePersonalBest(best);
    await owner.upgradeWithEmail(email, "hunter22", best);
    // That device's storage is not this one's.
    storage.clear();
    return { email, uid: owner.auth.currentUser?.uid };
  };

  test("signing in on a new browser restores the Player and keeps their higher best", async () => {
    const player = await existingPlayer(120);
    const cloud = openBrowser();
    await cloud.savePersonalBest(0);

    const best = await cloud.upgradeWithEmail(player.email, "hunter22", 40);

    expect(best).toBe(120);
    expect(cloud.auth.currentUser?.uid).toBe(player.uid);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(false);
  });

  test("a failed sign-in keeps the Guest, their cloud best and local progress", async () => {
    const email = `${unique()}@example.com`;
    const owner = openBrowser();
    await owner.savePersonalBest(0);
    await owner.upgradeWithEmail(email, "hunter22", 0);
    const cloud = openBrowser();
    await cloud.savePersonalBest(80);
    const uid = cloud.auth.currentUser?.uid;
    storage.set("tsSRLB", '[{"1":80}]');

    await expect(cloud.upgradeWithEmail(email, "wrong-pass", 80)).rejects.toMatchObject({
      code: expect.stringMatching(/^auth\/(wrong-password|invalid-credential)$/),
    });

    expect(storage.get("tsSRLB")).toBe('[{"1":80}]');
    expect(cloud.auth.currentUser?.uid).toBe(uid);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(true);
    expect(await cloud.savePersonalBest(0)).toBe(80);

    // The same Guest can retry and still brings their progress along.
    expect(await cloud.upgradeWithEmail(email, "hunter22", 80)).toBe(80);
  });

  test("local and anonymous Guest bests merge upward into the restored Player", async () => {
    const player = await existingPlayer(50);
    const fromLocal = openBrowser();
    await fromLocal.savePersonalBest(0);

    expect(await fromLocal.upgradeWithEmail(player.email, "hunter22", 90)).toBe(90);

    // Only the Guest's cloud Profile still holds this one.
    const fromGuest = openBrowser();
    await fromGuest.savePersonalBest(130);

    expect(await fromGuest.upgradeWithEmail(player.email, "hunter22", 0)).toBe(130);
    expect(fromGuest.auth.currentUser?.uid).toBe(player.uid);
    expect(await fromLocal.savePersonalBest(0)).toBe(130);
  });

  test("a Google sign-in already linked to a Player switches to that Player", async () => {
    const sub = unique();
    const owner = openBrowser();
    await owner.savePersonalBest(100);
    await signInWithGoogle(owner, sub, 100);
    const cloud = openBrowser();
    await cloud.savePersonalBest(140);

    const best = await signInWithGoogle(cloud, sub, 40);

    expect(best).toBe(140);
    expect(cloud.auth.currentUser?.uid).toBe(owner.auth.currentUser?.uid);
    expect(cloud.auth.currentUser?.providerData.length).toBe(1);
  });

  test("Google with the email of a password Player restores that Player", async () => {
    const player = await existingPlayer(60);
    const cloud = openBrowser();
    await cloud.savePersonalBest(70);

    const best = await signInWithGoogle(cloud, unique(), 0, player.email);

    expect(best).toBe(70);
    expect(cloud.auth.currentUser?.uid).toBe(player.uid);
  });

  test("a Guest's cloud best survives a save that fails after switching Player", async () => {
    const player = await existingPlayer(50);
    const cloud = openBrowser();
    await cloud.savePersonalBest(130);
    // Dropping the database client at the switch stands in for a closed tab.
    const stop = cloud.watchUser((user) => {
      if (user?.uid === player.uid) terminate(cloud.db);
    });

    await expect(cloud.upgradeWithEmail(player.email, "hunter22", 0)).rejects.toThrow();
    stop();
    // The next visit: same browser storage, restored Player, empty local board.
    const reopened = openBrowser();
    await signInWithEmailAndPassword(reopened.auth, player.email, "hunter22");

    expect(await reopened.savePersonalBest(0)).toBe(130);
    expect([...storage.keys()]).toEqual(["tsSRLP"]);
  });

  test("a signed-in Player never gets a second Player", async () => {
    const player = await existingPlayer(60);
    const cloud = openBrowser();
    await cloud.savePersonalBest(0);
    await cloud.upgradeWithEmail(player.email, "hunter22", 0);

    expect(await cloud.upgradeWithEmail(player.email, "hunter22", 0)).toBe(60);
    expect(await cloud.upgradeWithEmail(`${unique()}@example.com`, "hunter22", 0)).toBe(60);
    expect(cloud.auth.currentUser?.uid).toBe(player.uid);
    expect(cloud.auth.currentUser?.email).toBe(player.email);
  });
});
