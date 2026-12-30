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

describe("index.html page", () => {
  test("leaves pinch-zoom enabled", () => {
    expect(html).toContain('name="viewport"');
    expect(html).not.toMatch(/user-scalable|maximum-scale/);
  });

  test("calls this device's best Best, since a Personal Best can be higher", () => {
    const hud = /<header[\s\S]*<\/header>/.exec(html)![0];
    expect(hud).toContain(">Best<");
    expect(hud).not.toContain("Personal");
  });

  test("never advertises Fire, which this version does not have", () => {
    expect(html).not.toMatch(/\bfire\b/i);
  });

  test("has no inline style, which the policy blocks", () => {
    expect(html).not.toMatch(/\sstyle=/);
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
