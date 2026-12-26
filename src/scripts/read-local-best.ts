import { __SYNC_SINCE_KEY__ } from "./constants";
import readLocalBoard from "./read-local-board";

// The best Score this device may sync: none from before the last Player left.
export default function readLocalBest(): number {
  const since = Number(localStorage.getItem(__SYNC_SINCE_KEY__));
  const scores = readLocalBoard()
    .map((entry) => Object.entries(entry)[0])
    .filter(([time]) => Number(time) > since)
    .map(([, score]) => score);
  return Math.max(0, ...scores);
}
