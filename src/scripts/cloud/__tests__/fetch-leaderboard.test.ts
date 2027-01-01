import { afterAll, beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { initializeTestEnvironment, type RulesTestEnvironment } from "@firebase/rules-unit-testing";
import { deleteApp } from "firebase/app";
import { doc, type Firestore, serverTimestamp, setDoc } from "firebase/firestore";
import connectCloud from "../connect-cloud";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const config = {
  apiKey: "demo-key",
  authDomain: "demo-space-runner.firebaseapp.com",
  projectId: "demo-space-runner",
  appId: "demo-app",
};

describe.skipIf(!emulated)("reading the global top 10", () => {
  let env: RulesTestEnvironment;
  let cloud: ReturnType<typeof connectCloud>;

  const publish = (entries: Record<string, unknown>) =>
    env.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore() as unknown as Firestore;
      for (const [id, score] of Object.entries(entries)) {
        await setDoc(doc(db, "leaderboard", id), {
          displayName: "Pilot",
          score,
          updatedAt: serverTimestamp(),
        });
      }
    });

  beforeAll(async () => {
    env = await initializeTestEnvironment({
      projectId: config.projectId,
      firestore: {
        rules: await Bun.file(new URL("../../../../firestore.rules", import.meta.url)).text(),
      },
    });
    cloud = connectCloud(config, `top-${Date.now()}`);
  });

  beforeEach(async () => {
    await env.clearFirestore();
  });

  afterAll(async () => {
    await env.cleanup();
    await deleteApp(cloud.auth.app);
  });

  test("returns the ten highest Scores, highest first, to a signed-out reader", async () => {
    const entries = Array.from({ length: 12 }, (_, i) => [`id-${i}`, (i + 1) * 10]);
    await publish(Object.fromEntries(entries));

    const scores = (await cloud.fetchLeaderboard()).map((entry) => entry.score);

    expect(scores).toEqual([120, 110, 100, 90, 80, 70, 60, 50, 40, 30]);
  });

  test("keeps equal Scores in the same order on every refresh", async () => {
    await publish({ bravo: 50, delta: 50, alpha: 50, charlie: 90 });

    const first = (await cloud.fetchLeaderboard()).map((entry) => entry.id);
    await publish({ alpha: 50, delta: 50 });
    const second = (await cloud.fetchLeaderboard()).map((entry) => entry.id);

    expect(first).toEqual(["charlie", "delta", "bravo", "alpha"]);
    expect(second).toEqual(first);
  });

  test("reflects a Score published since the last read", async () => {
    await publish({ alpha: 10 });
    await cloud.fetchLeaderboard();

    await publish({ alpha: 30 });

    expect(await cloud.fetchLeaderboard()).toEqual([
      { id: "alpha", displayName: "Pilot", score: 30 },
    ]);
  });

  test("drops values that are not a plausible Score", async () => {
    await publish({ text: "<img src=x>", huge: 100_001, half: 1.5, zero: 0, good: 20 });

    expect(await cloud.fetchLeaderboard()).toEqual([
      { id: "good", displayName: "Pilot", score: 20 },
    ]);
  });
});
