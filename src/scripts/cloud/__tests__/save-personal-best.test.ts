import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { deleteApp, type FirebaseApp } from "firebase/app";
import connectCloud from "../connect-cloud";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const config = {
  apiKey: "demo-key",
  authDomain: "demo-space-runner.firebaseapp.com",
  projectId: "demo-space-runner",
  appId: "demo-app",
};

describe.skipIf(!emulated)("savePersonalBest", () => {
  const apps: FirebaseApp[] = [];
  let browser = 0;

  const openBrowser = () => {
    const cloud = connectCloud(config, `browser-${Date.now()}-${browser++}`);
    apps.push(cloud.auth.app);
    return cloud;
  };

  beforeEach(() => {
    Object.assign(globalThis, {
      localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    });
  });

  afterAll(async () => {
    await Promise.all(apps.map(deleteApp));
  });

  test("signs a Guest in anonymously and returns the stored Personal Best", async () => {
    const cloud = openBrowser();

    expect(await cloud.savePersonalBest(70)).toBe(70);
    expect(cloud.auth.currentUser?.isAnonymous).toBe(true);
    expect(await cloud.savePersonalBest(0)).toBe(70);
  });

  test("never replaces a higher Personal Best with a lower Score", async () => {
    const cloud = openBrowser();

    await cloud.savePersonalBest(90);

    expect(await cloud.savePersonalBest(40)).toBe(90);
    expect(await cloud.savePersonalBest(0)).toBe(90);
    expect(await cloud.savePersonalBest(110)).toBe(110);
  });

  test("keeps one Guest identity when saves overlap on first load", async () => {
    const cloud = openBrowser();

    await Promise.all([cloud.savePersonalBest(50), cloud.savePersonalBest(80)]);
    const uid = cloud.auth.currentUser?.uid;

    expect(await cloud.savePersonalBest(0)).toBe(80);
    expect(cloud.auth.currentUser?.uid).toBe(uid);
  });

  test("writes no Profile for a Guest who has not scored", async () => {
    const cloud = openBrowser();

    expect(await cloud.savePersonalBest(0)).toBe(0);
  });
});
