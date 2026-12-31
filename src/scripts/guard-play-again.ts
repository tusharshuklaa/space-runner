import isBoostKey from "./is-boost-key";

const pauseMs = 400;

let lastInputAt: number;
let isLeftover: boolean;

const noteInput = (e: Event) => {
  if ("key" in e && e.key !== "Enter" && !isBoostKey(e as KeyboardEvent)) return;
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

// Players still press Boost after the Run ends: Play Again works only after a pause in presses.
// Call at each game over; adding the same listeners again does nothing.
export default function guardPlayAgain(button: HTMLElement): void {
  lastInputAt = performance.now();
  isLeftover = true;
  for (const type of ["keydown", "keyup", "pointerdown", "pointerup"]) {
    document.addEventListener(type, noteInput, true);
  }
  button.addEventListener("click", dropLeftoverClick, true);
}
