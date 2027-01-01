import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const staticRoot = resolve(root, "dist");
const appFiles = new Set(
  ["manifest.webmanifest", "service-worker.js", "register-service-worker.js"].map((path) =>
    resolve(root, path),
  ),
);
const devHtml = resolve(root, ".dev.html");
const devCss = resolve(root, ".dev.css");
const source = await Bun.file(resolve(root, "index.html")).text();
// Bun serves several linked stylesheets in reverse order, but keeps the order of imports.
const sheets = [...source.matchAll(/<link rel=["']stylesheet["'] href=["']([^"']+)/g)];
await Bun.write(devCss, sheets.map(([, href]) => `@import "${href}";`).join("\n"));
// The policy is for the published page only: the dev server and emulators need local origins.
const page = source
  .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, "")
  .replace(/(<link rel=["']stylesheet[^>]*>\s*)+/, '<link rel="stylesheet" href="./.dev.css" />')
  // Bun inlines the font and bundles the CSS here, so the preloads would go unused and warn.
  .replace(/<link rel='preload'[^>]*>/g, "");
await Bun.write(devHtml, page.replace("./dist/game.js", "./src/scripts/app.ts"));

const homepage = (await import("../.dev.html")).default;

Bun.serve({
  routes: {
    "/": homepage,
  },
  development: true,
  async fetch(req) {
    const pathname = decodeURIComponent(new URL(req.url).pathname);
    const filePath = resolve(root, `.${pathname}`);
    if (!filePath.startsWith(staticRoot) && !appFiles.has(filePath)) {
      return new Response("Not found", { status: 404 });
    }

    const file = Bun.file(filePath);
    return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
  },
});
