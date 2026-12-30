import { afterAll, describe, expect, test } from "bun:test";
import { deleteApp } from "firebase/app";
import { createUserWithEmailAndPassword } from "firebase/auth";
import connectCloud from "../connect-cloud";
import sentEmails from "./sent-emails";

const emulated = Boolean(process.env.FIRESTORE_EMULATOR_HOST);
const config = {
  apiKey: "demo-key",
  authDomain: "demo-space-runner.firebaseapp.com",
  projectId: "demo-space-runner",
  appId: "demo-app",
};

describe.skipIf(!emulated)("requestPasswordReset", () => {
  const cloud = emulated ? connectCloud(config, `reset-${Date.now()}`) : undefined;

  afterAll(async () => {
    if (cloud) await deleteApp(cloud.auth.app);
  });

  test("emails a reset link to a Player", async () => {
    const email = `reset-${Date.now()}@example.com`;
    await createUserWithEmailAndPassword(cloud!.auth, email, "hunter22");

    await cloud!.requestPasswordReset(email);

    expect((await sentEmails(email)).map((sent) => sent.requestType)).toEqual(["PASSWORD_RESET"]);
  });

  test("answers the same for an email with no account", async () => {
    const email = `nobody-${Date.now()}@example.com`;

    await expect(cloud!.requestPasswordReset(email)).resolves.toBeUndefined();
  });
});
