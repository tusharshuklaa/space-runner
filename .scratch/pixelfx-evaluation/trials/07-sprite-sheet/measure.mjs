// Measure bundle size for three integration shapes, with real `bun build`
// outputs (raw and --minify, --target browser). Writes bundle-report.json.
// Vendored copy is generated into vendor/ (gitignored) from the installed
// package: all of src/core + the 14 kept effects + only the category
// _lib.js files those effects import. Rerun: bun measure.mjs
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = import.meta.dir;
const src = join(root, "node_modules/pixelfx/src");
if (!existsSync(src)) throw new Error("bun install first (node_modules/pixelfx missing)");

const selected = [
  "impacts/hit-flash", "spawn/disintegrate", "spawn/poof",
  "scifi/force-field", "scifi/jetpack",
  "ui/coin-collect", "pickups/collect-burst", "ui/crit-number",
  "ui/achievement", "ui/combo-counter", "ui/countdown",
  "transitions/crt-off", "transitions/glitch-wipe", "transitions/diamond-wipe",
];

// Which category _lib.js files do the kept effects actually import?
const libCategories = new Set();
for (const id of selected) {
  if (readFileSync(join(src, "fx", `${id}.js`), "utf8").includes('from "./_lib.js"'))
    libCategories.add(id.split("/")[0]);
}

// Build the vendored copy.
rmSync(join(root, "vendor"), { recursive: true, force: true });
const vendorFiles = [];
const copy = (from, to) => {
  mkdirSync(join(root, to).split("/").slice(0, -1).join("/"), { recursive: true });
  cpSync(join(src, from), join(root, to));
  vendorFiles.push({ file: to, bytes: statSync(join(root, to)).size });
};
copy("core/index.js", "vendor/pixelfx/core/index.js");
for (const f of readFileSync(join(src, "core/index.js"), "utf8").matchAll(/from "\.\/([\w-]+\.js)"/g))
  copy(`core/${f[1]}`, `vendor/pixelfx/core/${f[1]}`);
for (const id of selected) copy(`fx/${id}.js`, `vendor/pixelfx/fx/${id}.js`);
for (const cat of [...libCategories].sort()) copy(`fx/${cat}/_lib.js`, `vendor/pixelfx/fx/${cat}/_lib.js`);

// Entry that forces every selected effect + core API into the bundle.
const perEffectEntry = (core, fx) => [
  `import { createFx } from ${JSON.stringify(core)};`,
  ...selected.map((id, i) => `import * as fx${i} from ${JSON.stringify(fx(id))};`),
  `export function makeAll() { return [${selected.map((_, i) => `createFx(fx${i}, { x: fx${i}.meta.origin[0], y: fx${i}.meta.origin[1] })`).join(", ")}]; }`,
  `export const metas = [${selected.map((_, i) => `fx${i}.meta`).join(", ")}];`,
].join("\n");

rmSync(join(root, "entries"), { recursive: true, force: true });
rmSync(join(root, "dist"), { recursive: true, force: true });
mkdirSync(join(root, "entries"), { recursive: true });
writeFileSync(join(root, "entries/depend-per-effect.js"),
  perEffectEntry("pixelfx", (id) => `pixelfx/fx/${id}`));
writeFileSync(join(root, "entries/vendored.js"),
  perEffectEntry("../vendor/pixelfx/core/index.js", (id) => `../vendor/pixelfx/fx/${id}`));
writeFileSync(join(root, "entries/depend-barrel.js"), [
  `import { createFx } from "pixelfx";`,
  `import * as barrel from "pixelfx/fx/index.js";`,
  `export const allEffects = barrel.effects;`,
  `export function makeAll() { return Object.values(barrel.effects).map((m) => createFx(m, { x: m.meta.origin[0], y: m.meta.origin[1] })); }`,
].join("\n"));

function build(entry, minify, out) {
  const args = ["build", entry, "--target", "browser", "--outfile", out, ...(minify ? ["--minify"] : [])];
  execFileSync("bun", args, { cwd: root, stdio: "inherit" });
  return statSync(out).size;
}

const variants = [];
for (const name of ["depend-per-effect", "depend-barrel", "vendored"]) {
  const entry = `entries/${name}.js`;
  const rawBytes = build(entry, false, `dist/${name}.raw.js`);
  const minifiedBytes = build(entry, true, `dist/${name}.min.js`);
  console.log(`${name}: raw=${rawBytes} minified=${minifiedBytes}`);
  variants.push({
    name, entry,
    command: `bun build ${entry} --target browser [--minify] --outfile dist/${name}.[raw|min].js`,
    rawBytes, minifiedBytes,
  });
}

const report = {
  tool: `bun ${execFileSync("bun", ["--version"], { encoding: "utf8" }).trim()}`,
  pixelfx: readFileSync(join(root, "node_modules/pixelfx/package.json"), "utf8").match(/"version": "([^"]+)"/)[1],
  selected,
  vendor: {
    description: "All src/core files + selected effect files + only _lib.js files imported by selected effects",
    files: vendorFiles,
    sourceBytes: vendorFiles.reduce((n, f) => n + f.bytes, 0),
  },
  variants,
};
writeFileSync(join(root, "bundle-report.json"), JSON.stringify(report, null, 2) + "\n");
console.log(`wrote bundle-report.json (vendor source ${report.vendor.sourceBytes} B)`);