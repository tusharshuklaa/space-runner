import { describe, expect, test } from "bun:test";
import { firebaseConfig } from "../firebase-config";

const html = await Bun.file(new URL("../../../index.html", import.meta.url)).text();
const policy = /http-equiv="Content-Security-Policy"\s+content="([^"]*)"/.exec(html)?.[1] ?? "";

describe("index.html verify notice", () => {
  test("claims neither a private entry nor a sent email", () => {
    expect(html).toContain("Unverified: public Score won't update. Press Resend email.");
    expect(html).not.toMatch(/not public yet|link emailed/);
  });
});

describe("index.html Content-Security-Policy", () => {
  test("frames the configured authDomain for the Google popup", () => {
    expect(policy).toContain(`https://${firebaseConfig.authDomain}`);
  });

  test("allows nothing local, inline or evaluated", () => {
    expect(policy).toContain("default-src 'self'");
    expect(policy).not.toMatch(/localhost|127\.0\.0\.1|unsafe-|\*/);
  });
});
