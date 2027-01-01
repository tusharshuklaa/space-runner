export default class Sound {
  sound: HTMLAudioElement;

  constructor(src: string) {
    const soundEl = document.createElement("audio");
    soundEl.src = src;
    soundEl.setAttribute("preload", "auto");
    this.sound = soundEl;
    document.body.appendChild(this.sound);
  }

  play(): void {
    void this.sound.play().catch((error) => {
      if (error?.name !== "AbortError")
        console.warn("Audio playback failed", this.sound.src, error);
    });
  }

  stop(): void {
    this.sound.pause();
  }

  loopOn(): void {
    this.sound.loop = true;
  }
}
