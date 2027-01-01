type RunPhase = "idle" | "countdown" | "playing" | "dying" | "gameover";

interface RunShortcutInput {
  key?: string;
  phase: RunPhase;
  paused: boolean;
  blocked: boolean;
  repeat?: boolean;
}

export default function getRunShortcutAction({
  key,
  phase,
  paused,
  blocked,
  repeat,
}: RunShortcutInput): "start" | "pause" | "resume" | undefined {
  if (typeof key !== "string" || key.toLowerCase() !== "s" || repeat || blocked) return;
  if (paused) return "resume";
  if (phase === "idle" || phase === "gameover") return "start";
  if (phase === "countdown" || phase === "playing") return "pause";
  return undefined;
}
