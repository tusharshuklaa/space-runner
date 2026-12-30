// The keys that Boost during a Run.
const isBoostKey = (e: KeyboardEvent): boolean =>
  e.key === " " || e.key === "ArrowUp" || e.key === "w";

export default isBoostKey;
