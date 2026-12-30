import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const staticRoot = resolve(root, "dist");
const devHtml = resolve(root, ".dev.html");
const source = await Bun.file(resolve(root, "index.html")).text();
// The policy is for the published page only: the dev server and emulators need local origins.
const page = source
  .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>/, "")
  // Bun inlines the font into the CSS here, so its preload would go unused and warn.
  .replace(/<link rel='preload' as='font'[^>]*>/, "");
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
    if (!filePath.startsWith(staticRoot)) {
      return new Response("Not found", { status: 404 });
    }

    const file = Bun.file(filePath);
    return (await file.exists()) ? new Response(file) : new Response("Not found", { status: 404 });
  },
});
