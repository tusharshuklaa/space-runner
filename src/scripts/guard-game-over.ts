const pauseMs = 400;
// Include both Boost and Fire keys (even on repeat) so leftover presses never restart a Run.
const isRunKey = (e: KeyboardEvent) =>
  [" ", "ArrowUp", "w", "W", "f", "F", "Enter"].includes(e.key);

let lastInputAt: number;
let isLeftover: boolean;

const noteInput = (e: Event) => {
  if ("key" in e && !isRunKey(e as KeyboardEvent)) return;
  // A release or a key repeat belongs to the press before it.
  if (e.type.endsWith("down") && !(e as KeyboardEvent).repeat) {
    isLeftover = e.timeStamp - lastInputAt < pauseMs;
  }
  lastInputAt = e.timeStamp;
};

const dropLeftoverClick = (e: Event) => {
  // The time check lets a click with no press through, as screen readers send.
  if (!isLeftover || e.timeStamp - lastInputAt >= pauseMs) return;
  lastInputAt = e.timeStamp;
  e.stopImmediatePropagation();
};

// A tap beside Play Again would take its focus, and the next Space or Enter would do nothing.
const keepFocus = (e: Event) => {
  if (isLeftover) e.preventDefault();
};

// Players still press Boost after the Run ends: `screen` takes clicks only after a pause in presses.
// Call at each game over; adding the same listeners again does nothing.
export default function guardGameOver(screen: HTMLElement): void {
  lastInputAt = performance.now();
  isLeftover = true;
  for (const type of ["keydown", "keyup", "pointerdown", "pointerup"]) {
    document.addEventListener(type, noteInput, true);
  }
  screen.addEventListener("mousedown", keepFocus);
  screen.addEventListener("click", dropLeftoverClick, true);
}
