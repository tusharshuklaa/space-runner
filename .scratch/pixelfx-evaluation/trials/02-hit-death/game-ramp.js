// Trial-only ramp. Repo defines NO pixel palette ramp (ADR-0002 mandates
// one, names no colors) — this 8-step dark→bright violet ramp follows the
// PAL.* positional convention and is a design-spec decision, not a fact
// about the game. See evidence/02-hit-death/.
export const GAME_RAMP = [
  "#0a0618",
  "#1d1440",
  "#3b2a7a",
  "#6b4bd6",
  "#8f6df0",
  "#b08dff",
  "#e3c8ff",
  "#ffffff",
];
