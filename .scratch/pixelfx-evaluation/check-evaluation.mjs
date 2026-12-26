import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const doc = readFileSync(
  join(dirname(fileURLToPath(import.meta.url)), "evaluation.md"),
  "utf8",
);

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

// 06 desktop medians: canvas-2d ms/step and three.js ms/tick, plus mobile proxy labelling
const canvas2d = ["0.054", "0.094", "0.137", "0.429", "0.563", "0.171", "0.057",
  "0.988", "0.295", "1.206", "0.640", "0.283", "0.234", "1.163"];
const threejs = ["0.096", "0.146", "0.143", "0.566", "0.595", "0.187", "0.063",
  "0.991", "0.293", "1.256", "0.707", "0.275", "0.239", "1.383"];
const proxies = ["0.214", "0.377", "0.547", "1.715", "2.251", "0.683", "0.228",
  "3.954", "1.179", "4.824", "2.558", "1.132", "0.936", "4.651"];
for (const n of [...canvas2d, ...threejs, ...proxies]) has("06 number", n);
has("mobile labelling", "not-measured (proxy");
has("mobile labelling", "never a measurement");

// 07 bundle sizes (depend per-effect vs vendored identical minified)
for (const s of ["104,974", "173,495", "173,036", "1,149,960", "282,016", "22,092", "6,840", "saves 0 B"]) {
  has("07 number", s);
}
has("vendor rule", "never `pixelfx/fx/index.js`");

// Three trial-only palettes (distinctive hexes per trial)
for (const s of [
  "#0a0618", "#6b4bd6", "#8f6df0", "#e3c8ff", // 02
  "#14031f", "#7025b8", "#c65ce0", "#f9e0f9", // 03
  "#120a24", "#2a1548", "#5f86f7", "#1cc8f5", "#b5ecfb", // 04
  "trial-only", "no defined pixel palette ramp", "secondary ramp",
]) has("palette", s);

// Acting timing from 06
for (const s of [
  "0.260", "0.360", "freeze=0.07", "0.200", "0.000",
  "t=0.42", "t=1.5", "freeze=0.03", "step 42", "step 355", "step 172",
]) has("acting", s);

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