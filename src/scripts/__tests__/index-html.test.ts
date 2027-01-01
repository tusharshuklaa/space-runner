import { describe, expect, test } from "bun:test";
import { firebaseConfig } from "../firebase-config";

const html = await Bun.file(new URL("../../../index.html", import.meta.url)).text();
const styles = await Bun.file(new URL("../../../dist/styles/style.css", import.meta.url)).text();
const manifest = JSON.parse(
  await Bun.file(new URL("../../../manifest.webmanifest", import.meta.url)).text(),
);
const policy = /http-equiv="Content-Security-Policy"\s+content="([^"]*)"/.exec(html)?.[1] ?? "";

describe("index.html verify notice", () => {
  test("claims neither a private entry nor a sent email", () => {
    expect(html).toContain("Unverified: public Score won't update. Press Resend email.");
    expect(html).not.toMatch(/not public yet|link emailed/);
  });
});

describe("index.html public names", () => {
  test("provides public name settings for signed-in Players and Guests", () => {
    expect(html).toContain('id="displayName"');
    expect(html).toContain('id="publicNameHelp"');
    expect(html).toContain('id="saveDisplayName"');
  });
});

describe("index.html page", () => {
  test("links a standalone install manifest with standard icon sizes", () => {
    expect(html).toContain('<link rel="manifest" href="./manifest.webmanifest">');
    expect(html).toContain('<script src="./register-service-worker.js"></script>');
    expect(manifest).toMatchObject({
      start_url: "./",
      display: "standalone",
      orientation: "landscape",
    });
    expect(manifest.icons.map((icon: { sizes: string }) => icon.sizes)).toEqual(
      expect.arrayContaining(["192x192", "512x512"]),
    );
  });

  test("explains cloud connection requirements in Settings", () => {
    expect(html).toContain("Sign-in and the global Leaderboard need an internet connection.");
  });

  test("puts a close control in Settings and hides the opener while open", () => {
    const settings = /<section class="settingsModal[\s\S]*?<\/section>/.exec(html)?.[0] ?? "";
    expect(settings).toContain('id="closeSettings"');
    expect(styles).toContain(
      '.overlay:has(#closeSettings) .gear[aria-expanded="true"] {\n  visibility: hidden;',
    );
    expect(styles).toContain(".settingsClose {\n  position: absolute;");
  });

  test("overlays a readable HUD on a full-height playfield", () => {
    const playfield = /\.gameContainer \{([^}]*)\}/.exec(styles)?.[1] ?? "";
    const header = /\.header \{([^}]*)\}/.exec(styles)?.[1] ?? "";
    const stat = /\.stat \{([^}]*)\}/.exec(styles)?.[1] ?? "";
    expect(playfield).toContain("position: relative");
    expect(playfield).toContain("height: 100dvh");
    expect(header).toContain("position: absolute");
    expect(header).toContain("inset: 0 0 auto");
    expect(header).not.toContain("box-shadow");
    expect(stat).toContain("flex: 1");
    expect(stat).toContain("font: var(--t-s)");
    expect(stat).toContain("text-shadow:");
  });

  test("hides the FIRE button on desktop pointers while retaining touch controls", () => {
    expect(styles).toContain("@media (hover: hover) and (pointer: fine)");
    expect(styles).toContain(".fireBtn3d {\n    display: none;");
  });

  test("gives mobile FIRE a large, translucent circular target inset from screen edges", () => {
    const fireButton = /\.fireBtn3d \{([^}]*)\}/.exec(styles)?.[1] ?? "";
    expect(fireButton).toContain("width: 80px");
    expect(fireButton).toContain("height: 80px");
    expect(fireButton).toContain("border-radius: 50%");
    expect(fireButton).toContain("var(--s-3) + env(safe-area-inset-right)");
    expect(fireButton).toContain("var(--s-3) + env(safe-area-inset-bottom)");
    expect(styles).toContain(
      ".btnPrimary.fireBtn3d {\n  background-color: color-mix(in srgb, var(--c-ship) 78%, transparent);",
    );
  });

  test("leaves pinch-zoom enabled", () => {
    expect(html).toContain('name="viewport"');
    expect(html).not.toMatch(/user-scalable|maximum-scale/);
  });

  test("calls this device's best Best, since a Personal Best can be higher", () => {
    const hud = /<header[\s\S]*<\/header>/.exec(html)![0];
    expect(hud).toContain(">Best<");
    expect(hud).not.toContain("Personal");
  });

  test("shows Boost and Fire rows in the start overlay control legend", () => {
    const legend = /<div class="legend">([\s\S]*?)<\/div>\s*<\/div>/.exec(html)?.[1] ?? "";
    expect(html).toMatch(/<div class="controlRow">[\s\S]*?<span>Boost<\/span>[\s\S]*?<\/div>/);
    expect(html).toMatch(/<div class="controlRow">[\s\S]*?<span>Fire<\/span>[\s\S]*?<\/div>/);
    expect(html).toContain('class="controlRow controlRowRun"');
    expect(html).toContain("Start / restart<br>pause / resume");
    expect(legend).toContain("<kbd>↑</kbd>");
    expect(legend).toContain("<kbd>W</kbd>");
    expect(legend).toContain("<kbd>L-Click</kbd>");
    expect(legend).toContain("<kbd>Tap</kbd>");
    expect(legend).toContain("<span>Boost</span>");
    expect(legend).toContain("<kbd>Space</kbd>");
    expect(legend).toContain("<kbd>F</kbd>");
    expect(legend).toContain("<kbd>R-Click</kbd>");
    expect(legend).toContain("<kbd>Fire</kbd>");
    expect(legend).toContain("<span>Fire</span>");
  });

  test("documents S in the start overlay and persistent Settings controls", () => {
    const legend = /<div class="legend">([\s\S]*?)<\/div>\s*<\/div>/.exec(html)?.[1] ?? "";
    const howToPlay = /<section class="howToPlay"[\s\S]*?<\/section>/.exec(html)?.[0] ?? "";
    expect(legend).toContain("<kbd>S</kbd>");
    expect(legend).toContain("Start / restart<br>pause / resume");
    expect(howToPlay).toContain("<kbd>S</kbd>");
    expect(howToPlay).toContain("to start or restart");
    expect(howToPlay).toContain("to pause and press it again to resume");
  });

  test("explains Boost, Fire, Beams, Debris, and Event Horizon in How to play", () => {
    const howToPlay = /<section class="howToPlay"[\s\S]*?<\/section>/.exec(html)?.[0] ?? "";
    expect(howToPlay).toMatch(/Boost.*↑.*W.*left-click.*tap/is);
    expect(howToPlay).toMatch(/Fire.*Space.*F.*right-click.*Fire/is);
    expect(howToPlay).toContain("Beam");
    expect(howToPlay).toContain("+10 Score");
    expect(howToPlay).toContain("Debris");
    expect(howToPlay).toContain("Breach");
    expect(howToPlay).toContain("bonus Score");
    expect(howToPlay).toContain("Black Hole");
    expect(howToPlay).toContain("Event Horizon");
    expect(howToPlay.replace(/Black Hole/g, "")).not.toMatch(
      /\b(pipe|asteroid|obstacle|hole|jump|flap|shoot|shot)s?\b/i,
    );
  });

  test("contains no retired 2D playfield DOM markup", () => {
    expect(html).not.toMatch(/id="(starry|obst1|obst2|character)"/);
    expect(html).not.toMatch(/class="(blackHole|clearStrip)"/);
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
