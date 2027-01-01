import { afterAll, beforeAll, beforeEach, describe, expect, test } from "bun:test";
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
  limit,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from "firebase/firestore";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);

describe.skipIf(!emulated)("firestore rules", () => {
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

  describe("public Leaderboard", () => {
    const MINE = "A".repeat(20);
    const SPARE = "B".repeat(20);
    const THEIRS = "C".repeat(20);

    const asPlayer = (uid = "player-a", verified = true) =>
      env
        .authenticatedContext(uid, {
          email_verified: verified,
          firebase: { sign_in_provider: "password" },
        })
        .firestore() as unknown as Firestore;
    const signedOut = () => env.unauthenticatedContext().firestore() as unknown as Firestore;
    const entry = (db: Firestore, id = MINE) => doc(db, "leaderboard", id);
    const owner = (db: Firestore, id = MINE) => doc(db, "publicIds", id);
    const score = (value: unknown, displayName: unknown = "Pilot") => ({
      displayName,
      score: value,
      updatedAt: serverTimestamp(),
    });

    // The three writes a first publish makes.
    const claim = (db: Firestore, id = MINE, uid = "player-a", value = 60) =>
      writeBatch(db)
        .set(profile(db, uid), { ...best(value), publicId: id })
        .set(owner(db, id), { uid })
        .set(entry(db, id), score(value))
        .commit();

    beforeEach(async () => {
      await assertSucceeds(claim(asPlayer("player-b"), THEIRS, "player-b", 50));
    });

    test("a Player publishes and raises an entry that anyone can read", async () => {
      const db = asPlayer();

      await assertSucceeds(claim(db));
      await assertSucceeds(
        writeBatch(db)
          .set(profile(db, "player-a"), best(90), { merge: true })
          .set(entry(db), score(90))
          .commit(),
      );
      await assertSucceeds(getDoc(entry(signedOut())));
    });

    test("public names are trimmed, bounded, and can change at the same Score", async () => {
      const db = asPlayer();

      await assertSucceeds(claim(db));
      for (const name of ["", "   ", " Pilot", "Pilot ", "x".repeat(33)]) {
        await assertFails(setDoc(entry(db), score(60, name)));
      }
      await assertSucceeds(setDoc(entry(db), score(60, "Ace Pilot")));
    });

    test("anyone can list at most the top 10", async () => {
      const board = collection(signedOut(), "leaderboard");

      await assertSucceeds(getDocs(query(board, limit(10))));
      await assertFails(getDocs(query(board, limit(11))));
      await assertFails(getDocs(board));
    });

    test("Guests and signed-out clients cannot publish", async () => {
      await assertFails(claim(asGuest("player-a")));
      await assertFails(claim(signedOut()));

      await assertSucceeds(claim(asPlayer()));
      const guest = asGuest("player-a");
      await assertSucceeds(setDoc(profile(guest, "player-a"), best(90), { merge: true }));
      await assertFails(setDoc(entry(guest), score(90)));
      await assertFails(setDoc(entry(signedOut()), score(90)));
    });

    test("nobody can take over another Player's public ID or entry", async () => {
      const db = asPlayer();

      await assertFails(claim(db, THEIRS));
      await assertFails(setDoc(profile(db, "player-a"), { ...best(60), publicId: THEIRS }));
      await assertFails(setDoc(owner(db, THEIRS), { uid: "player-a" }));
      await assertSucceeds(setDoc(profile(db, "player-a"), best(60)));
      await assertFails(setDoc(entry(db, THEIRS), score(60)));
      await assertFails(deleteDoc(entry(db, THEIRS)));
      await assertFails(deleteDoc(owner(db, THEIRS)));
      await assertFails(getDoc(owner(db, THEIRS)));
      await assertFails(getDocs(collection(db, "publicIds")));
    });

    test("a Player with an unverified email saves privately but cannot publish", async () => {
      const unverified = asPlayer("player-a", false);

      await assertSucceeds(setDoc(profile(unverified, "player-a"), best(60)));
      await assertFails(claim(unverified));
      await assertFails(setDoc(owner(unverified), { uid: "player-a" }));

      // Published while verified: the token losing the claim stops further raises.
      await assertSucceeds(claim(asPlayer()));
      await assertFails(
        writeBatch(unverified)
          .set(profile(unverified, "player-a"), best(90), { merge: true })
          .set(entry(unverified), score(90))
          .commit(),
      );
    });

    describe("account deletion", () => {
      const mark = (db: Firestore, uid = "player-a") => doc(db, "deletedPlayers", uid);
      const marked = () => ({ deletedAt: serverTimestamp() });
      const erase = (db: Firestore, id = MINE, uid = "player-a") =>
        writeBatch(db)
          .delete(entry(db, id))
          .delete(owner(db, id))
          .delete(profile(db, uid))
          .set(mark(db, uid), marked())
          .commit();

      beforeEach(async () => {
        await assertSucceeds(claim(asPlayer()));
      });

      test("the owner removes entry, ID record and Profile together, verified or not", async () => {
        const db = asPlayer("player-a", false);

        await assertSucceeds(erase(db));
        // Again, as a retry after a failed account removal does.
        await assertSucceeds(setDoc(mark(db), marked()));
        await env.withSecurityRulesDisabled(async (context) => {
          const stored = context.firestore() as unknown as Firestore;
          for (const ref of [entry(stored), owner(stored), profile(stored, "player-a")]) {
            expect((await getDoc(ref)).exists()).toBe(false);
          }
        });
      });

      test("a Player without a public ID deletes just the Profile", async () => {
        const db = asPlayer("player-c");
        await assertSucceeds(setDoc(profile(db, "player-c"), best(10)));

        await assertSucceeds(
          writeBatch(db)
            .delete(profile(db, "player-c"))
            .set(mark(db, "player-c"), marked())
            .commit(),
        );
      });

      test("no part can be deleted on its own, so there is never a second entry", async () => {
        const db = asPlayer();
        const batch = () => writeBatch(db);

        await assertFails(deleteDoc(entry(db)));
        await assertFails(deleteDoc(owner(db)));
        await assertFails(deleteDoc(profile(db, "player-a")));
        await assertFails(setDoc(mark(db), marked()));
        await assertFails(batch().delete(profile(db, "player-a")).set(mark(db), marked()).commit());
        await assertFails(
          batch()
            .delete(profile(db, "player-a"))
            .delete(owner(db))
            .set(mark(db), marked())
            .commit(),
        );
        await assertFails(
          batch()
            .delete(profile(db, "player-a"))
            .delete(entry(db))
            .set(mark(db), marked())
            .commit(),
        );
        await assertFails(batch().delete(entry(db)).delete(owner(db)).commit());
        await assertFails(
          batch().delete(entry(db)).delete(owner(db)).delete(profile(db, "player-a")).commit(),
        );
      });

      test("nothing can be written again once the account is deleted", async () => {
        const db = asPlayer();
        await assertSucceeds(erase(db));

        await assertFails(setDoc(profile(db, "player-a"), best(90)));
        await assertFails(claim(db));
        await assertFails(claim(db, SPARE));
        await assertFails(setDoc(entry(db), score(60)));
        await assertFails(deleteDoc(mark(db)));
        await assertFails(getDoc(mark(db)));
      });

      test("nobody else can delete or block a Player", async () => {
        const stranger = asPlayer("player-b");

        for (const db of [stranger, asGuest("player-a"), signedOut()]) {
          await assertFails(erase(db));
          await assertFails(setDoc(mark(db), marked()));
          await assertFails(deleteDoc(entry(db)));
        }
        // The stranger's own deletion cannot carry someone else's records along.
        await assertFails(
          writeBatch(stranger)
            .delete(entry(stranger, THEIRS))
            .delete(owner(stranger, THEIRS))
            .delete(profile(stranger, "player-b"))
            .delete(entry(stranger))
            .set(mark(stranger, "player-b"), marked())
            .commit(),
        );
        await assertFails(
          writeBatch(stranger)
            .delete(owner(stranger))
            .set(mark(stranger, "player-b"), marked())
            .commit(),
        );
      });

      test("a mark holds nothing but its time", async () => {
        const db = asPlayer("player-c");

        await assertFails(setDoc(mark(db, "player-c"), {}));
        await assertFails(setDoc(mark(db, "player-c"), { deletedAt: new Date(0) }));
        await assertFails(setDoc(mark(db, "player-c"), { ...marked(), email: "a@example.com" }));
      });
    });

    test("a Player cannot hold a second public ID or drop the first", async () => {
      const db = asPlayer();
      await assertSucceeds(claim(db));

      await assertFails(claim(db, SPARE));
      await assertFails(setDoc(owner(db, SPARE), { uid: "player-a" }));
      await assertFails(setDoc(entry(db, SPARE), score(60)));
      await assertFails(setDoc(profile(db, "player-a"), best(60)));
      await assertFails(deleteDoc(profile(db, "player-a")));
      await assertFails(deleteDoc(owner(db)));
      await assertFails(deleteDoc(entry(db)));
    });

    test("an ID, its owner record and the Profile must be claimed together", async () => {
      const db = asPlayer();

      await assertFails(setDoc(profile(db, "player-a"), { ...best(60), publicId: MINE }));
      await assertFails(setDoc(owner(db), { uid: "player-a" }));
      await assertFails(setDoc(entry(db), score(60)));
      // Two IDs in one batch.
      await assertFails(
        writeBatch(db)
          .set(profile(db, "player-a"), { ...best(60), publicId: MINE })
          .set(owner(db), { uid: "player-a" })
          .set(owner(db, SPARE), { uid: "player-a" })
          .commit(),
      );
      await assertFails(
        writeBatch(db)
          .set(profile(db, "player-a"), { ...best(60), publicId: MINE })
          .set(owner(db), { uid: "player-b" })
          .commit(),
      );
    });

    test("a public ID cannot be a UID or free text", async () => {
      for (const id of ["player-a", "a@example.com", "A".repeat(28)]) {
        await assertFails(claim(asPlayer(), id));
      }
    });

    test("an entry holds only the Player's Personal Best and the server time", async () => {
      const db = asPlayer();
      await assertSucceeds(claim(db));
      await assertSucceeds(setDoc(profile(db, "player-a"), best(90), { merge: true }));

      for (const data of [
        score(100),
        score(89),
        score("90"),
        { score: 90 },
        { score: 90, updatedAt: new Date(0) },
        { ...score(90), uid: "player-a" },
        { ...score(90), email: "a@example.com" },
        { ...score(90), name: "A" },
      ]) {
        await assertFails(setDoc(entry(db), data));
      }
      await assertSucceeds(setDoc(entry(db), score(90)));
    });

    test("an implausible Score cannot be published", async () => {
      for (const value of [0, -1, 10.5, 100_001]) {
        await assertFails(claim(asPlayer(), MINE, "player-a", value));
      }
    });

    test("an entry is never lowered or re-stamped", async () => {
      const db = asPlayer();
      await assertSucceeds(claim(db));

      await assertFails(setDoc(entry(db), score(60)));
      await env.withSecurityRulesDisabled(async (context) => {
        await setDoc(entry(context.firestore() as unknown as Firestore), score(80));
      });
      await assertFails(setDoc(entry(db), score(60)));
    });
  });
});
