import { afterAll, beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { initializeTestEnvironment, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { deleteApp, type FirebaseApp } from "firebase/app";
import { signInWithEmailAndPassword } from "firebase/auth";
import { collection, type Firestore, getDocs } from "firebase/firestore";
import { __LEADERBOARD_KEY__ } from "../../constants";
import readLocalBest from "../../read-local-best";
import connectCloud from "../connect-cloud";
import deletePlayerData from "../delete-player-data";
import sentEmails from "./sent-emails";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const config = {
  apiKey: "demo-key",
  authDomain: "demo-space-runner.firebaseapp.com",
  projectId: "demo-space-runner",
  appId: "demo-app",
};

describe.skipIf(!emulated)("deleting a Player", () => {
  const apps: FirebaseApp[] = [];
  const storage = new Map<string, string>();
  let count = 0;
  let env: RulesTestEnvironment;

  const unique = () => `${Date.now()}-${count++}`;
  const openBrowser = () => {
    const cloud = connectCloud(config, `delete-${unique()}`);
    apps.push(cloud.auth.app);
    return cloud;
  };
  const newPlayer = async (best: number) => {
    const email = `${unique()}@example.com`;
    const cloud = openBrowser();
    await cloud.savePersonalBest(best);
    await cloud.upgradeWithEmail(email, "hunter22", best);
    await fetch((await sentEmails(email))[0].oobLink);
    await cloud.savePersonalBest(0);
    return { cloud, email, uid: cloud.auth.currentUser!.uid };
  };
  // Every stored document that still belongs to the Player, plus the board's size.
  const stored = async (uid: string) => {
    const found = { profile: false, publicIds: 0, entries: 0 };
    await env.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore() as unknown as Firestore;
      found.profile = (await getDocs(collection(db, "players"))).docs.some((d) => d.id === uid);
      found.publicIds = (await getDocs(collection(db, "publicIds"))).docs.filter(
        (d) => d.data().uid === uid,
      ).length;
      found.entries = (await getDocs(collection(db, "leaderboard"))).size;
    });
    return found;
  };

  beforeAll(async () => {
    env = await initializeTestEnvironment({
      projectId: config.projectId,
      firestore: {
        rules: await Bun.file(new URL("../../../../firestore.rules", import.meta.url)).text(),
      },
    });
  });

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
    await env.cleanup();
    await Promise.all(apps.map(deleteApp));
  });

  test("removes the entry, Profile, public ID and account", async () => {
    const { cloud, email, uid } = await newPlayer(70);
    const before = await stored(uid);

    await cloud.deletePlayer("hunter22");

    expect(await stored(uid)).toEqual({
      profile: false,
      publicIds: 0,
      entries: before.entries - 1,
    });
    expect(cloud.auth.currentUser).toBeNull();
    await expect(signInWithEmailAndPassword(cloud.auth, email, "hunter22")).rejects.toThrow();
  });

  test("with a wrong password nothing is deleted", async () => {
    const { cloud, uid } = await newPlayer(70);
    const before = await stored(uid);

    await expect(cloud.deletePlayer("not-the-one")).rejects.toThrow("auth/");

    expect(await stored(uid)).toEqual(before);
    expect(cloud.auth.currentUser?.uid).toBe(uid);
  });

  test("the next sync is a fresh Guest that receives none of the old Scores", async () => {
    storage.set(__LEADERBOARD_KEY__, JSON.stringify([{ "1000": 70 }]));
    const { cloud, uid } = await newPlayer(70);

    await cloud.deletePlayer("hunter22");

    expect(await cloud.savePersonalBest(readLocalBest())).toBe(0);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(true);
    expect(cloud.auth.currentUser?.uid).not.toBe(uid);
    expect(storage.get(__LEADERBOARD_KEY__)).toBe(JSON.stringify([{ "1000": 70 }]));
  });

  test("a save running alongside rebuilds nothing", async () => {
    const { cloud, uid } = await newPlayer(70);

    await Promise.allSettled([
      cloud.deletePlayer("hunter22"),
      cloud.savePersonalBest(500),
      cloud.savePersonalBest(600),
    ]);
    const after = await stored(uid);

    expect(after.profile).toBe(false);
    expect(after.publicIds).toBe(0);
  });

  test("another device still signed in cannot rebuild the data", async () => {
    const { cloud, email, uid } = await newPlayer(70);
    const other = openBrowser();
    await other.savePersonalBest(0);
    await other.upgradeWithEmail(email, "hunter22", 0);

    await cloud.deletePlayer("hunter22");

    await expect(other.savePersonalBest(900)).rejects.toThrow();
    expect((await stored(uid)).profile).toBe(false);
  });

  test("can be run again when the account outlived its data", async () => {
    const { cloud, uid } = await newPlayer(70);
    // The state left when removing the account itself fails.
    await deletePlayerData(cloud.db, uid);
    await expect(cloud.savePersonalBest(80)).rejects.toThrow();

    await cloud.deletePlayer("hunter22");

    expect(cloud.auth.currentUser).toBeNull();
    expect((await stored(uid)).profile).toBe(false);
  });

  test("a Guest has no account to delete", async () => {
    const cloud = openBrowser();
    await cloud.savePersonalBest(10);

    await expect(cloud.deletePlayer("hunter22")).rejects.toThrow();

    expect(cloud.auth.currentUser?.isAnonymous).toBe(true);
  });
});
