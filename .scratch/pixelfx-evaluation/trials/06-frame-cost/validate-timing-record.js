export function validateTimingRecord(rec) {
  if (!rec || typeof rec !== "object") return false;
  if (typeof rec.id !== "string" || !rec.id || !["canvas-2d", "threejs"].includes(rec.mode)) return false;
  if (!Number.isFinite(rec.duration) || !Number.isInteger(rec.steps) || rec.steps <= 0) return false;
  if (!Number.isInteger(rec.reps) || rec.reps < 1) return false;
  if (rec.mode === "canvas-2d") {
    if (!Array.isArray(rec.runsMsPerStep) || rec.runsMsPerStep.length !== rec.reps) return false;
    if (!Number.isFinite(rec.medianMsPerStep)) return false;
    if (!["within-budget", "over-budget"].includes(rec.verdictSubstep120)) return false;
    if (!["within-budget", "over-budget"].includes(rec.verdictRender60)) return false;
    if (!rec.mobileProxy || rec.mobileProxy.status !== "not-measured" || !Number.isFinite(rec.mobileProxy.proxyMs)) return false;
  } else {
    if (!Array.isArray(rec.runsMsPerTick) || rec.runsMsPerTick.length !== rec.reps) return false;
    if (!Number.isFinite(rec.medianMsPerTick)) return false;
    if (rec.putImageDataCalls !== rec.steps || rec.textureVersionBumps !== rec.steps) return false;
    if (!["within-budget", "over-budget"].includes(rec.verdictRender60)) return false;
  }
  return true;
}
