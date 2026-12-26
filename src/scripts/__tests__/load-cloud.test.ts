import { describe, expect, test } from "bun:test";
import loadCloud from "../load-cloud";

describe("loadCloud", () => {
  test("stays local when Firebase is not configured", async () => {
    expect(await loadCloud({ apiKey: "", authDomain: "", projectId: "", appId: "" })).toBeNull();
  });
});
