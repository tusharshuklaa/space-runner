// Trial-only ramp. ADR-0002 mandates one retro ramp but names no colors and
// the repo defines none (exploration-verified); steps 4/6/7 anchor on repo
// starColors #A751CC / #DE9AF9 / #F9E0F9, others interpolate dark→bright.
// Design-spec decision — not a production palette.
export const TRIAL_RAMP = [
  "#14031f",
  "#2e0a4d",
  "#4d1580",
  "#7025b8",
  "#a751cc",
  "#c65ce0",
  "#de9af9",
  "#f9e0f9",
];
