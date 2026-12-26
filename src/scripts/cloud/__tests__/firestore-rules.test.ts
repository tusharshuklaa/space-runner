import { afterAll, beforeAll, beforeEach, describe, test } from "bun:test";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from "@firebase/rules-unit-testing";
import {
  collection,
  deleteDoc,
  doc,
  type Firestore,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);

describe.skipIf(!emulated)("firestore rules: private Profile", () => {
  let env: RulesTestEnvironment;

  const asGuest = (uid: string) =>
    env
      .authenticatedContext(uid, { firebase: { sign_in_provider: "anonymous" } })
      .firestore() as unknown as Firestore;
  const profile = (db: Firestore, uid = "guest-a") => doc(db, "players", uid);
  const best = (personalBest: unknown) => ({ personalBest, updatedAt: serverTimestamp() });

  beforeAll(async () => {
    env = await initializeTestEnvironment({
      projectId: "demo-space-runner",
      firestore: {
        rules: await Bun.file(new URL("../../../../firestore.rules", import.meta.url)).text(),
      },
    });
  });

  beforeEach(async () => {
    await env.clearFirestore();
    await env.withSecurityRulesDisabled(async (context) => {
      const db = context.firestore() as unknown as Firestore;
      await setDoc(profile(db, "guest-b"), best(50));
    });
  });

  afterAll(async () => {
    await env.cleanup();
  });

  test("a Guest can create, read and raise their own Profile", async () => {
    const db = asGuest("guest-a");

    await assertSucceeds(setDoc(profile(db), best(10)));
    await assertSucceeds(setDoc(profile(db), best(100_000)));
    await assertSucceeds(getDoc(profile(db)));
  });

  test("a Guest cannot reach another Player's Profile", async () => {
    const db = asGuest("guest-a");

    await assertFails(getDoc(profile(db, "guest-b")));
    await assertFails(setDoc(profile(db, "guest-b"), best(60)));
    await assertFails(getDocs(collection(db, "players")));
  });

  test("a signed-out client cannot read or write a Profile", async () => {
    const db = env.unauthenticatedContext().firestore() as unknown as Firestore;

    await assertFails(getDoc(profile(db, "guest-b")));
    await assertFails(setDoc(profile(db, "guest-b"), best(60)));
  });

  test("a Personal Best cannot be lowered or deleted", async () => {
    const db = asGuest("guest-b");

    await assertFails(setDoc(profile(db, "guest-b"), best(49)));
    await assertFails(deleteDoc(profile(db, "guest-b")));
  });

  test("implausible or malformed Profiles are rejected", async () => {
    const db = asGuest("guest-a");

    for (const data of [
      best(0),
      best(-1),
      best(100_001),
      best(10.5),
      best("10"),
      { personalBest: 10 },
      { updatedAt: serverTimestamp() },
      { personalBest: 10, updatedAt: new Date(0) },
      { ...best(10), email: "guest@example.com" },
    ]) {
      await assertFails(setDoc(profile(db), data));
    }
  });
});
