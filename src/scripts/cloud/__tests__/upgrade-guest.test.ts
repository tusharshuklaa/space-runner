import { afterAll, describe, expect, test } from "bun:test";
import { deleteApp, type FirebaseApp } from "firebase/app";
import { GoogleAuthProvider, linkWithCredential, type User } from "firebase/auth";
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
  let count = 0;

  // Emulator accounts outlive a test run unless every identity is unique.
  const unique = () => `${Date.now()}-${count++}`;
  const openBrowser = () => {
    const cloud = connectCloud(config, `upgrade-${unique()}`);
    apps.push(cloud.auth.app);
    return cloud;
  };
  // The popup needs a real browser, so Google is linked with the emulator's fake credential.
  const google = (sub: string) => (guest: User) =>
    linkWithCredential(
      guest,
      GoogleAuthProvider.credential(
        JSON.stringify({ sub, email: `${sub}@example.com`, email_verified: true }),
      ),
    );

  afterAll(async () => {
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

  test("linking Google keeps the UID and raises the cloud Personal Best", async () => {
    const cloud = openBrowser();
    await cloud.savePersonalBest(30);
    const uid = cloud.auth.currentUser?.uid;

    const best = await upgradeGuest(cloud.auth, cloud.db, google(unique()), 90);

    expect(best).toBe(90);
    expect(cloud.auth.currentUser?.uid).toBe(uid);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(false);
    expect(await cloud.savePersonalBest(0)).toBe(90);
  });

  test("repeating an upgrade neither lowers nor duplicates the Profile", async () => {
    const cloud = openBrowser();
    const link = google(unique());
    await cloud.savePersonalBest(50);
    const uid = cloud.auth.currentUser?.uid;
    await upgradeGuest(cloud.auth, cloud.db, link, 70);

    expect(await upgradeGuest(cloud.auth, cloud.db, link, 20)).toBe(70);
    expect(cloud.auth.currentUser?.uid).toBe(uid);
    expect(cloud.auth.currentUser?.providerData.length).toBe(1);
  });

  test("a failed sign-in keeps the Guest, their cloud best and local progress", async () => {
    const email = `${unique()}@example.com`;
    const owner = openBrowser();
    await owner.savePersonalBest(0);
    await owner.upgradeWithEmail(email, "hunter22", 0);
    const cloud = openBrowser();
    await cloud.savePersonalBest(80);
    const uid = cloud.auth.currentUser?.uid;
    const writes: unknown[] = [];
    Object.assign(globalThis, {
      localStorage: {
        getItem: () => '[{"1":80}]',
        setItem: (...args: unknown[]) => writes.push(args),
        removeItem: (...args: unknown[]) => writes.push(args),
      },
    });

    await expect(cloud.upgradeWithEmail(email, "hunter22", 80)).rejects.toMatchObject({
      code: "auth/email-already-in-use",
    });

    expect(writes).toEqual([]);
    expect(cloud.auth.currentUser?.uid).toBe(uid);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(true);
    expect(await cloud.savePersonalBest(0)).toBe(80);
  });
});
