// Trial-only 8-step ramp for ticket 04. Repo defines NO pixel palette ramp
// (ADR-0002 mandates one, names no colors — exploration notes §4). Decision
// for the design spec, not a production palette. Five hexes taken verbatim
// from existing game colors (src/scripts/constants.ts starColors /
// pipeColorPalette); darkest two extend toward void, last is white, the
// endpoint every stock pixelfx palette uses. Luminance non-decreasing.
export const TRIAL_RAMP = [
  "#120a24",
  "#2a1548",
  "#a751cc",
  "#5f86f7",
  "#1cc8f5",
  "#de9af9",
  "#b5ecfb",
  "#ffffff",
];
