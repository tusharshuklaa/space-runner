import { afterAll, describe, expect, test } from "bun:test";
import { deleteApp, type FirebaseApp } from "firebase/app";
import connectCloud from "../connect-cloud";

describe("connectCloud App Check", () => {
  const apps: FirebaseApp[] = [];
  const scripts: string[] = [];
  // Just enough of a page to see whether reCAPTCHA is put on it.
  const fakeDocument = {
    scripts: [],
    body: { appendChild: () => {} },
    head: { appendChild: (element: { src?: string }) => scripts.push(element.src ?? "") },
    createElement: () => ({ style: {}, remove: () => {} }),
    getElementById: () => null,
  };
  // Never a real project: nothing is requested until Auth or Firestore is used.
  const open = async (projectId: string, appCheckSiteKey: string) => {
    const before = scripts.length;
    Object.assign(globalThis, { document: fakeDocument });
    const config = { apiKey: "fake", authDomain: "", projectId, appId: "fake", appCheckSiteKey };
    apps.push(connectCloud(config, `app-check-${apps.length}-${Date.now()}`).auth.app);
    await Bun.sleep(20);
    Reflect.deleteProperty(globalThis, "document");
    return scripts.slice(before);
  };

  afterAll(async () => {
    await Promise.all(apps.map(deleteApp));
  });

  test("loads nothing without a site key", async () => {
    expect(await open("no-such-project", "")).toEqual([]);
  });

  test("loads nothing against the emulators", async () => {
    expect(await open("demo-space-runner", "site-key")).toEqual([]);
  });

  test("loads reCAPTCHA when a site key is set", async () => {
    expect(await open("no-such-project", "site-key")).toEqual([
      "https://www.google.com/recaptcha/api.js",
    ]);
  });
});
