import { __MAX_SCORE__ } from "./constants";

export default function isScore(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) > 0 && (value as number) <= __MAX_SCORE__;
}
