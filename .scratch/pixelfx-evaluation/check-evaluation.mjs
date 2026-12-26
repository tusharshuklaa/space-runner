import { readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const base = dirname(fileURLToPath(import.meta.url));
const doc = readFileSync(join(base, "evaluation.md"), "utf8");
const frameCost = JSON.parse(readFileSync(join(base, "evidence/06-frame-cost/results.json"), "utf8"));
const bundle = JSON.parse(readFileSync(join(base, "trials/07-sprite-sheet/bundle-report.json"), "utf8"));
const fmt = (n) => n.toLocaleString("en-US");

const failures = [];
const check = (label, ok) => {
  if (!ok) failures.push(label);
};
const lowerDoc = doc.toLowerCase();
const has = (label, needle) => check(`${label}: missing ${JSON.stringify(needle)}`, lowerDoc.includes(needle.toLowerCase()));

// Headings (spec-required sections)
for (const h of [
  "# pixelfx evaluation",
  "## Decision: conditional go",
  "## Shortlist",
  "## Vendor vs depend",
  "## Palette recolor",
  "## Acting timing",
  "## Fallback if three.js compositing fails",
  "## License",
  "## Risks / open checks",
  "## Rejected effects",
  "## Evidence and method",
]) has("heading", h);

// Headless honesty: no visual/mobile proof claimed; conditional go owes browser proof
for (const s of [
  "headless",
  "no browser",
  "not measured",
  "Conditional go",
  "browser proof",
  "No visual proof",
]) has("qualification", s);

// All 14 kept effects (02: 3 + 03: 5 + 04: 6) and all 8 rejected
const kept = [
  "impacts/hit-flash", "spawn/disintegrate", "spawn/poof",
  "scifi/force-field", "scifi/jetpack", "ui/coin-collect",
  "pickups/collect-burst", "ui/crit-number", "ui/achievement",
  "ui/combo-counter", "ui/countdown", "transitions/crt-off",
  "transitions/glitch-wipe", "transitions/diamond-wipe",
];
for (const id of kept) has("kept effect", id);
const rejected = [
  "impacts/blunt-hit", "impacts/heavy-landing", "spawn/dissolve-burn",
  "scifi/emp-blast", "scifi/glitch", "scifi/hologram",
  "weather/fireflies", "weather/clouds",
];
for (const id of rejected) has("rejected effect", id);

// 06 desktop medians derived from evidence/06-frame-cost/results.json
check("06 canvas2d ids match shortlist", JSON.stringify(frameCost.canvas2d.map((r) => r.id)) === JSON.stringify(kept));
check("06 threejs ids match shortlist", JSON.stringify(frameCost.threejs.map((r) => r.id)) === JSON.stringify(kept));
for (const r of frameCost.canvas2d) {
  has("06 canvas2d median", r.medianMsPerStep.toFixed(3));
  has("06 mobile proxy", `not-measured (proxy ${r.mobileProxy.proxyMs.toFixed(3)} ms)`);
  check(`06 proxy labelling ${r.id}`, r.mobileProxy.status === "not-measured" && r.mobileProxy.label === "proxy" && r.mobileProxy.factor === 4);
}
for (const r of frameCost.threejs) has("06 threejs median", r.medianMsPerTick.toFixed(3));
has("mobile labelling", "never a measurement");

// 07 bundle sizes derived from trials/07-sprite-sheet/bundle-report.json + sheet files
check("07 selected matches shortlist", JSON.stringify(bundle.selected) === JSON.stringify(kept));
for (const v of bundle.variants) {
  has("07 variant raw", `${fmt(v.rawBytes)}`);
  has("07 variant minified", `${fmt(v.minifiedBytes)}`);
}
const vendored = bundle.variants.find((v) => v.name === "vendored");
const depend = bundle.variants.find((v) => v.name === "depend-per-effect");
check("07 vendoring saves 0 B", vendored.minifiedBytes === depend.minifiedBytes);
has("07 vendoring saves 0 B", "saves 0 B");
for (const [label, pred] of [
  ["core", (f) => f.file.includes("/core/")],
  ["effects", (f) => f.file.includes("/fx/") && !f.file.includes("_lib")],
  ["_lib", (f) => f.file.includes("_lib")],
]) {
  const files = bundle.vendor.files.filter(pred);
  has(`07 vendor ${label} total`, `${fmt(files.reduce((s, f) => s + f.bytes, 0))} B`);
  has(`07 vendor ${label} count`, `${files.length} `);
}
has("07 vendor total", `${fmt(bundle.vendor.files.reduce((s, f) => s + f.bytes, 0))} B`);
check("07 vendor file count", bundle.vendor.files.length === 34);
for (const name of ["hit-flash.png", "hit-flash.json"]) {
  has("07 sheet size", `${fmt(statSync(join(base, "trials/07-sprite-sheet/sheets/impacts/hit-flash", name)).size)} B`);
}
has("vendor rule", "never `pixelfx/fx/index.js`");

// Three trial-only palettes (distinctive hexes per trial)
for (const s of [
  "#0a0618", "#6b4bd6", "#8f6df0", "#e3c8ff", // 02
  "#14031f", "#7025b8", "#c65ce0", "#f9e0f9", // 03
  "#120a24", "#2a1548", "#5f86f7", "#1cc8f5", "#b5ecfb", // 04
  "trial-only", "no defined pixel palette ramp", "secondary ramp",
]) has("palette", s);

// Acting timing derived from evidence/06-frame-cost/results.json
for (const a of frameCost.acting) {
  has("acting effect", a.id);
  if (a.actWindupSec !== null) has("acting windup", `${a.actWindupSec.toFixed(3)}s`);
  if (a.actRecoverySec !== null) has("acting recovery", `${a.actRecoverySec.toFixed(3)}s`);
  has("acting first ink", `step ${a.firstInkStep}`);
  has("acting last ink", `step ${a.lastInkStep}`);
  for (const hit of a.actHits) has("acting hit", `t=${hit.t}s freeze=${hit.freeze}s`);
}

// Fallback order + license
for (const s of [
  "sprite-sheet overlays first", "hand-rolled", "second fallback",
  "works with caveats", "MIT", "PatchPixel", "NOTICE",
]) has("fallback/license", s);

// Risks / open checks owed
for (const s of [
  "browser visual check at game scale", "real mobile throttling",
  "WebGL render", "actor-mask", "secondary ramps",
]) has("risk", s);

// Pin / provenance
for (const s of ["pixelfx@0.3.1", "5294518", "three@0.188.0", "Apple M6"]) {
  has("provenance", s);
}

if (failures.length) {
  console.error(`FAIL: ${failures.length} check(s) failed`);
  for (const f of failures) console.error(` - ${f}`);
  process.exit(1);
}
console.log(`PASS: evaluation.md contains all required headings, 14 kept + 8 rejected effects, 06/07 numbers, palettes, acting, fallback, license, risks`);
