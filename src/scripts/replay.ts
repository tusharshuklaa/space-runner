// Plays a one-shot CSS animation from its first frame, even while it is still running.
export default function replay(el: HTMLElement, className: string): void {
  el.classList.remove(className);
  // Restarts only if the browser sees the class gone.
  void el.offsetWidth;
  el.classList.add(className);
}
