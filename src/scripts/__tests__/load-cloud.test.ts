import { describe, expect, test } from "bun:test";
import loadCloud from "../load-cloud";

describe("loadCloud", () => {
  // Runs first: a successful load stays cached for the whole test process.
  test("tries again after a failed load", async () => {
    // An empty API key makes Firebase Auth refuse to start.
    const broken = { apiKey: "", authDomain: "", projectId: "broken", appId: "" };
    await expect(loadCloud(broken)).rejects.toThrow("auth/invalid-api-key");

    expect(await loadCloud({ ...broken, projectId: "" })).toBeNull();
  });

  test("stays local when Firebase is not configured", async () => {
    expect(await loadCloud({ apiKey: "", authDomain: "", projectId: "", appId: "" })).toBeNull();
  });
});
