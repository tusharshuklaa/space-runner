// One canvas pixel is one logical pixel (same size as --px), so stars stay crisp and on whole pixels.
export default function addStars(canvas: HTMLCanvasElement): void {
  const draw = () => {
    const px = Math.ceil((window.innerHeight * 0.05) / 16);
    canvas.width = Math.ceil(window.innerWidth / px);
    canvas.height = Math.ceil(window.innerHeight / px);
    canvas.style.width = `${canvas.width * px}px`;

    const ctx = canvas.getContext("2d")!;
    const ramp = window.getComputedStyle(document.documentElement);
    for (let i = (canvas.width * canvas.height) / 650; i > 0; i--) {
      const pick = Math.random();
      const token = pick < 0.7 ? "--c-panel" : pick < 0.94 ? "--c-beam" : "--c-text";
      ctx.fillStyle = ramp.getPropertyValue(token);
      ctx.fillRect(
        Math.floor(Math.random() * canvas.width),
        Math.floor(Math.random() * canvas.height),
        1,
        1,
      );
    }
  };

  draw();
  window.addEventListener("resize", draw);
}
