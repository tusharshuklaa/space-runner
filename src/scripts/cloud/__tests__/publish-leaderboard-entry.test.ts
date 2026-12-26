import { afterAll, beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { initializeTestEnvironment, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { deleteApp, type FirebaseApp } from "firebase/app";
import { collection, type Firestore, getDocs } from "firebase/firestore";
import { doc, getDoc } from "firebase/firestore/lite";
import connectCloud from "../connect-cloud";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const config = {
  apiKey: "demo-key",
  authDomain: "demo-space-runner.firebaseapp.com",
  projectId: "demo-space-runner",
  appId: "demo-app",
};

describe.skipIf(!emulated)("publishing a Player to the Leaderboard", () => {
  const apps: FirebaseApp[] = [];
  let count = 0;

  const unique = () => `${Date.now()}-${count++}`;
  const openBrowser = () => {
    const cloud = connectCloud(config, `publish-${unique()}`);
    apps.push(cloud.auth.app);
    return cloud;
  };
  type Cloud = ReturnType<typeof connectCloud>;
  let env: RulesTestEnvironment;

  // Every stored entry; the public may only list the top 10.
  const leaderboard = async () => {
    const entries = new Map<string, Record<string, unknown>>();
    await env.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore() as unknown as Firestore;
      for (const entry of (await getDocs(collection(db, "leaderboard"))).docs) {
        entries.set(entry.id, entry.data());
      }
    });
    return entries;
  };
  const publicId = async (cloud: Cloud): Promise<string> => {
    const uid = cloud.auth.currentUser?.uid ?? "";
    return (await getDoc(doc(cloud.db, "players", uid))).data()?.publicId;
  };

  const newPlayer = async (best: number) => {
    const email = `${unique()}@example.com`;
    const cloud = openBrowser();
    await cloud.savePersonalBest(best);
    await cloud.upgradeWithEmail(email, "hunter22", best);
    return { cloud, email };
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
    Object.assign(globalThis, {
      localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    });
  });

  afterAll(async () => {
    await env.cleanup();
    await Promise.all(apps.map(deleteApp));
  });

  test("upgrading publishes the Personal Best under a random public ID", async () => {
    const { cloud } = await newPlayer(70);

    const id = await publicId(cloud);
    const entry = (await leaderboard()).get(id);

    expect(id).toMatch(/^[A-Za-z0-9]{20}$/);
    expect(id).not.toBe(cloud.auth.currentUser?.uid);
    expect(Object.keys(entry ?? {}).sort()).toEqual(["score", "updatedAt"]);
    expect(entry?.score).toBe(70);
  });

  test("a Guest is never published", async () => {
    const before = (await leaderboard()).size;
    const cloud = openBrowser();

    await cloud.savePersonalBest(80);

    expect(await publicId(cloud)).toBeUndefined();
    expect((await leaderboard()).size).toBe(before);
  });

  test("a higher Personal Best updates the same entry, a lower Score or retry does not", async () => {
    const { cloud } = await newPlayer(70);
    const id = await publicId(cloud);
    const size = (await leaderboard()).size;

    await cloud.savePersonalBest(120);
    const raised = (await leaderboard()).get(id);
    await cloud.savePersonalBest(40);
    await cloud.savePersonalBest(120);
    const entries = await leaderboard();

    expect(raised?.score).toBe(120);
    expect(entries.get(id)).toEqual(raised);
    expect(entries.size).toBe(size);
  });

  test("a Player keeps one public ID and one entry across devices", async () => {
    const { cloud, email } = await newPlayer(70);
    const size = (await leaderboard()).size;
    const other = openBrowser();
    await other.savePersonalBest(30);

    await other.upgradeWithEmail(email, "hunter22", 200);
    const entries = await leaderboard();

    expect(await publicId(other)).toBe(await publicId(cloud));
    expect(entries.get(await publicId(cloud))?.score).toBe(200);
    expect(entries.size).toBe(size);
  });

  test("a Player who has not scored is published with their first Score", async () => {
    const { cloud } = await newPlayer(0);
    const size = (await leaderboard()).size;

    await cloud.savePersonalBest(10);

    expect((await leaderboard()).get(await publicId(cloud))?.score).toBe(10);
    expect((await leaderboard()).size).toBe(size + 1);
  });

  test("concurrent first publishes and raises neither duplicate nor regress", async () => {
    const { cloud, email } = await newPlayer(0);
    const other = openBrowser();
    await other.savePersonalBest(0);
    await other.upgradeWithEmail(email, "hunter22", 0);
    const size = (await leaderboard()).size;

    await Promise.all([
      cloud.savePersonalBest(50),
      other.savePersonalBest(90),
      cloud.savePersonalBest(60),
      other.savePersonalBest(10),
    ]);
    const entries = await leaderboard();

    expect(entries.size).toBe(size + 1);
    expect(entries.get(await publicId(cloud))?.score).toBe(90);
  });
});
