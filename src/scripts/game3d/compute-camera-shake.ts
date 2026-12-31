// Matches motion-contract.md shake: 2 cycles in hard 30ms steps (-A, +A, -A, +A), 0 under reduced motion.
export default function computeCameraShake(
  elapsedMs: number,
  durationMs: number,
  amplitude: number,
  reducedMotion: boolean,
): number {
  if (reducedMotion || durationMs <= 0 || amplitude === 0) return 0;
  if (elapsedMs < 0 || elapsedMs >= durationMs) return 0;
  const step = Math.floor(elapsedMs / 30);
  return step % 2 === 0 ? -amplitude : amplitude;
}
