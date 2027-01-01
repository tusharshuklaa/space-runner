import { afterAll, beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { initializeTestEnvironment, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { deleteApp, type FirebaseApp } from "firebase/app";
import { GoogleAuthProvider, linkWithCredential } from "firebase/auth";
import { collection, type Firestore, getDocs } from "firebase/firestore";
import { doc, getDoc } from "firebase/firestore/lite";
import connectCloud from "../connect-cloud";
import upgradeGuest from "../upgrade-guest";
import sentEmails from "./sent-emails";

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
    await verify(email);
    await cloud.savePersonalBest(0);
    return { cloud, email };
  };
  const verify = async (email: string) => {
    const [sent] = await sentEmails(email);
    await fetch(sent.oobLink);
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
    const { cloud, email } = await newPlayer(70);

    const id = await publicId(cloud);
    const entry = (await leaderboard()).get(id);

    expect(id).toMatch(/^[A-Za-z0-9]{20}$/);
    expect(id).not.toBe(cloud.auth.currentUser?.uid);
    expect(Object.keys(entry ?? {}).sort()).toEqual(["displayName", "score", "updatedAt"]);
    expect(entry?.displayName).toBe(cloud.auth.currentUser?.displayName);
    expect(entry?.displayName).toMatch(/^Runner-[A-Za-z0-9]{6}$/);
    expect(JSON.stringify(entry)).not.toContain(email);
    expect(JSON.stringify(entry)).not.toContain(cloud.auth.currentUser?.uid ?? "");
    expect(entry?.score).toBe(70);
  });

  test("an unverified Player is published only once their email is verified", async () => {
    const email = `${unique()}@example.com`;
    const cloud = openBrowser();
    await cloud.savePersonalBest(70);

    expect(await cloud.upgradeWithEmail(email, "hunter22", 70)).toBe(70);
    expect(await publicId(cloud)).toBeUndefined();
    const nickname = cloud.auth.currentUser?.displayName;
    expect(nickname).toMatch(/^Runner-[A-Za-z0-9]{6}$/);

    await verify(email);
    await cloud.savePersonalBest(0);

    const entry = (await leaderboard()).get(await publicId(cloud));
    expect(entry?.displayName).toBe(nickname);
    expect(entry?.score).toBe(70);
  });

  test("an email verified in an earlier session publishes with a stale token", async () => {
    const email = `${unique()}@example.com`;
    const cloud = openBrowser();
    await cloud.savePersonalBest(70);
    await cloud.upgradeWithEmail(email, "hunter22", 70);
    await verify(email);
    // As on a later visit: the user record knows, the cached token does not.
    await cloud.auth.currentUser?.reload();

    await cloud.savePersonalBest(0);

    expect((await leaderboard()).get(await publicId(cloud))?.score).toBe(70);
  });

  test("sign-up sends one verification email and it can be sent again", async () => {
    const email = `${unique()}@example.com`;
    const cloud = openBrowser();
    await cloud.savePersonalBest(0);

    await cloud.upgradeWithEmail(email, "hunter22", 0);
    expect((await sentEmails(email)).map((sent) => sent.requestType)).toEqual(["VERIFY_EMAIL"]);

    await cloud.resendVerification();
    expect(await sentEmails(email)).toHaveLength(2);

    // Signing in again elsewhere sends nothing.
    const other = openBrowser();
    await other.savePersonalBest(0);
    await other.upgradeWithEmail(email, "hunter22", 0);
    expect(await sentEmails(email)).toHaveLength(2);
  });

  test("a Guest who links Google is published without a verification email", async () => {
    const email = `${unique()}@example.com`;
    const cloud = openBrowser();
    await cloud.savePersonalBest(70);
    const credential = GoogleAuthProvider.credential(
      JSON.stringify({ sub: unique(), email, email_verified: true, name: "Nova Pilot" }),
    );

    await upgradeGuest(
      cloud.auth,
      cloud.db,
      (guest) => linkWithCredential(guest, credential),
      () => credential,
      70,
      10_000,
    );

    const entry = (await leaderboard()).get(await publicId(cloud));
    expect(cloud.auth.currentUser?.displayName).toBe("Nova Pilot");
    expect(entry?.displayName).toBe("Nova Pilot");
    expect(entry?.score).toBe(70);
    expect(await sentEmails(email)).toEqual([]);
  });

  test("a Guest stays private before choosing a public name", async () => {
    const before = (await leaderboard()).size;
    const cloud = openBrowser();

    await cloud.savePersonalBest(80);

    expect(await publicId(cloud)).toBeUndefined();
    expect((await leaderboard()).size).toBe(before);
  });

  test("a Guest opts in with their cloud best and keeps the same public entry", async () => {
    const before = (await leaderboard()).size;
    const cloud = openBrowser();
    await cloud.savePersonalBest(80);

    await cloud.setDisplayName("  Star Pilot  ");

    const id = await publicId(cloud);
    const first = (await leaderboard()).get(id);
    expect(id).toMatch(/^[A-Za-z0-9]{20}$/);
    expect(id).not.toBe(cloud.auth.currentUser?.uid);
    expect(Object.keys(first ?? {}).sort()).toEqual(["displayName", "score", "updatedAt"]);
    expect(first?.displayName).toBe("Star Pilot");
    expect(first?.score).toBe(80);
    expect((await leaderboard()).size).toBe(before + 1);

    await cloud.setDisplayName("Nova Pilot");
    const renamed = (await leaderboard()).get(id);
    expect(renamed?.displayName).toBe("Nova Pilot");
    expect(renamed?.score).toBe(80);

    await cloud.savePersonalBest(90);
    const raised = (await leaderboard()).get(id);
    expect(raised?.displayName).toBe("Nova Pilot");
    expect(raised?.score).toBe(90);
    expect((await leaderboard()).size).toBe(before + 1);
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

  test("changing a Player name updates the existing entry at the same Score", async () => {
    const { cloud } = await newPlayer(70);
    const id = await publicId(cloud);
    const size = (await leaderboard()).size;

    await cloud.setDisplayName("  Star Pilot  ");

    const entry = (await leaderboard()).get(id);
    expect(entry?.displayName).toBe("Star Pilot");
    expect(entry?.score).toBe(70);
    expect((await leaderboard()).size).toBe(size);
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
