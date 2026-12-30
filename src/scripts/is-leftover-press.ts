const guardMs = 400;

// Players still press Boost as the Run ends, and that must not press Play Again.
export default function isLeftoverPress(e: KeyboardEvent, shownAt: number): boolean {
  return (e.key === " " || e.key === "Enter") && (e.repeat || e.timeStamp - shownAt < guardMs);
}
