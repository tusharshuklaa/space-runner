import { beforeEach, describe, expect, test } from "bun:test";
import offerSignInHint from "../offer-sign-in-hint";

type Load = NonNullable<Parameters<typeof offerSignInHint>[0]>;

const fakeElement = (hidden: boolean) => {
  const classes = new Set(hidden ? ["hidden"] : []);
  return {
    classList: {
      remove: (name: string) => classes.delete(name),
      add: (name: string) => classes.add(name),
      contains: (name: string) => classes.has(name),
    },
  };
};

let elements: Record<string, ReturnType<typeof fakeElement>>;
const storage = new Map<string, string>();

beforeEach(() => {
  storage.clear();
  elements = { "#overlay": fakeElement(false), "#signInHint": fakeElement(true) };
  Object.assign(globalThis, {
    document: { querySelectorAll: (selector: string) => [elements[selector]] },
    localStorage: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => {
        storage.set(key, value);
      },
    },
  });
});

const signedIn = (isAnonymous: boolean) =>
  (async () => ({ auth: { currentUser: { isAnonymous } } })) as unknown as Load;
const shown = () => !elements["#signInHint"].classList.contains("hidden");

describe("offerSignInHint", () => {
  test("offers a Guest the hint once", async () => {
    await offerSignInHint(signedIn(true));
    expect(shown()).toBe(true);

    elements["#signInHint"].classList.add("hidden");
    await offerSignInHint(signedIn(true));
    expect(shown()).toBe(false);
  });

  test("says nothing to a Player or without a cloud", async () => {
    await offerSignInHint(signedIn(false));
    await offerSignInHint(async () => null);

    expect(shown()).toBe(false);
    expect(storage.size).toBe(0);
  });

  test("keeps the hint for later if the next Run has already started", async () => {
    elements["#overlay"].classList.add("hidden");

    await offerSignInHint(signedIn(true));

    expect(shown()).toBe(false);
    expect(storage.size).toBe(0);
  });
});
