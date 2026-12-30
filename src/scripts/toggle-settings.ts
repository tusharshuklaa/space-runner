import { $ } from "./util";

// Length of the closing transition in motion.css.
const closeMs = 120;

let hideTimer: ReturnType<typeof setTimeout> | undefined;

export default function toggleSettings(): void {
  const modal = $("#settingsModal") as HTMLElement;
  const gear = $("#toggleSettings") as HTMLElement;
  const isOpening = !modal.classList.contains("isOpen");

  clearTimeout(hideTimer);
  modal.classList.toggle("isOpen", isOpening);
  modal.classList.toggle("isClosing", !isOpening);
  gear.setAttribute("aria-expanded", `${isOpening}`);

  if (isOpening) {
    modal.classList.remove("hidden");
    modal.tabIndex = -1;
    modal.focus();
  } else {
    gear.focus();
    hideTimer = setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("isClosing");
    }, closeMs);
  }
}
