interface PauseOverlay {
  show: () => void;
  hide: () => void;
  dispose: () => void;
}

export default function createPauseOverlay(
  mountParent: HTMLElement,
  onResume: () => void,
): PauseOverlay {
  const overlay = document.createElement("section");
  overlay.className = "pauseOverlay hidden";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Game paused");

  const card = document.createElement("div");
  card.className = "pauseCard";

  const title = document.createElement("h2");
  title.className = "pauseTitle";
  title.textContent = "Paused";

  const resumeBtn = document.createElement("button");
  resumeBtn.type = "button";
  resumeBtn.className = "btn btnPrimary pauseResumeBtn";
  resumeBtn.textContent = "Resume";

  card.append(title, resumeBtn);
  overlay.appendChild(card);
  mountParent.appendChild(overlay);

  resumeBtn.addEventListener("click", onResume);

  return {
    show: () => {
      overlay.classList.remove("hidden");
      resumeBtn.focus({ preventScroll: true });
    },
    hide: () => {
      resumeBtn.blur();
      overlay.classList.add("hidden");
    },
    dispose: () => {
      resumeBtn.removeEventListener("click", onResume);
      overlay.remove();
    },
  };
}
