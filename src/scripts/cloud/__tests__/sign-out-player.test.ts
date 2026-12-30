import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { deleteApp, type FirebaseApp } from "firebase/app";
import { signOut } from "firebase/auth";
import { terminate } from "firebase/firestore/lite";
import { __LEADERBOARD_KEY__, __PENDING_BEST_KEY__ } from "../../constants";
import readLocalBest from "../../read-local-best";
import connectCloud from "../connect-cloud";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const config = {
  apiKey: "demo-key",
  authDomain: "demo-space-runner.firebaseapp.com",
  projectId: "demo-space-runner",
  appId: "demo-app",
};

describe.skipIf(!emulated)("signing a Player out", () => {
  const apps: FirebaseApp[] = [];
  const storage = new Map<string, string>();
  let count = 0;

  const unique = () => `${Date.now()}-${count++}`;
  const openBrowser = () => {
    const cloud = connectCloud(config, `sign-out-${unique()}`);
    apps.push(cloud.auth.app);
    return cloud;
  };
  const board = JSON.stringify([{ "1000": 90 }]);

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

  afterAll(async () => {
    await Promise.all(apps.map(deleteApp));
  });

  test("leaves a fresh Guest that receives nothing of the Player's", async () => {
    storage.set(__LEADERBOARD_KEY__, board);
    const cloud = openBrowser();
    await cloud.savePersonalBest(readLocalBest());
    await cloud.upgradeWithEmail(`${unique()}@example.com`, "hunter22", readLocalBest());
    const uid = cloud.auth.currentUser?.uid;
    storage.set(__PENDING_BEST_KEY__, "120");

    await cloud.signOutPlayer();

    expect(cloud.auth.currentUser).toBeNull();
    expect(await cloud.savePersonalBest(readLocalBest())).toBe(0);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(true);
    expect(cloud.auth.currentUser?.uid).not.toBe(uid);
    expect(storage.has(__PENDING_BEST_KEY__)).toBe(false);
    expect(storage.get(__LEADERBOARD_KEY__)).toBe(board);
  });

  // The SDK signs out by itself on a password reset elsewhere or a disabled account.
  const newPlayer = async () => {
    const cloud = openBrowser();
    await cloud.savePersonalBest(0);
    await cloud.upgradeWithEmail(`${unique()}@example.com`, "hunter22", 0);
    return cloud;
  };

  test("a forced sign-out hands the new Guest none of the Player's Scores", async () => {
    const cloud = await newPlayer();
    storage.set(__LEADERBOARD_KEY__, board);
    storage.set(__PENDING_BEST_KEY__, "120");

    await signOut(cloud.auth);

    expect(await cloud.savePersonalBest(0)).toBe(0);
    expect(readLocalBest()).toBe(0);
    expect(storage.has(__PENDING_BEST_KEY__)).toBe(false);
    expect(storage.get(__LEADERBOARD_KEY__)).toBe(board);
  });

  test("the Run that finds a forced sign-out stays pending when its save fails", async () => {
    const cloud = await newPlayer();
    await signOut(cloud.auth);
    await terminate(cloud.db);

    await expect(cloud.savePersonalBest(40)).rejects.toThrow();

    expect(storage.get(__PENDING_BEST_KEY__)).toBe("40");
  });

  test("a Run pending after signing out survives the next sync", async () => {
    const cloud = await newPlayer();
    await cloud.signOutPlayer();
    storage.set(__PENDING_BEST_KEY__, "30");

    expect(await cloud.savePersonalBest(0)).toBe(30);
  });

  test("a Guest's save includes the best on this device", async () => {
    storage.set(__LEADERBOARD_KEY__, board);

    expect(await openBrowser().savePersonalBest(0)).toBe(90);
  });

  test("the next Player does not inherit the previous Player's best", async () => {
    const email = `${unique()}@example.com`;
    const second = openBrowser();
    await second.savePersonalBest(10);
    await second.upgradeWithEmail(email, "hunter22", 0);
    storage.set(__LEADERBOARD_KEY__, board);
    const cloud = openBrowser();
    await cloud.savePersonalBest(0);
    await cloud.upgradeWithEmail(`${unique()}@example.com`, "hunter22", readLocalBest());

    await cloud.signOutPlayer();
    await cloud.savePersonalBest(readLocalBest());

    expect(await cloud.upgradeWithEmail(email, "hunter22", readLocalBest())).toBe(10);
  });
});
