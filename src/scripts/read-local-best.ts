import readLocalBoard from "./read-local-board";

export default function readLocalBest(): number {
  return Math.max(0, ...readLocalBoard().map((entry) => Object.values(entry)[0]));
}
