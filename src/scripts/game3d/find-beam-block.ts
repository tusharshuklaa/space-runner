import type { BeamBlock, BeamState } from "./create-beam-pool";

// Blocks are half a Gap tall and stack outward from both Gap edges. `y` must be outside the Gap.
export default function findBeamBlock(
  { gapBottom, gapTop }: Pick<BeamState, "gapBottom" | "gapTop">,
  y: number,
): BeamBlock {
  const height = (gapTop - gapBottom) / 2;
  if (y >= gapTop) {
    const steps = Math.floor((y - gapTop) / height);
    const bottom = gapTop + steps * height;
    return { index: steps + 1, bottom, top: bottom + height, hits: 0 };
  }
  const steps = Math.floor((gapBottom - y) / height);
  const top = gapBottom - steps * height;
  return { index: -steps - 1, bottom: top - height, top, hits: 0 };
}
