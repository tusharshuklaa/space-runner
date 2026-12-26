import { __PENDING_BEST_KEY__ } from "../constants";
import isScore from "../is-score";

const read = (): number => {
  const value = Number(localStorage.getItem(__PENDING_BEST_KEY__));
  return isScore(value) ? value : 0;
};

// A best held on this device until a Player save covers it.
const pendingBest = {
  read,
  keep(best: number) {
    if (isScore(best) && best > read()) localStorage.setItem(__PENDING_BEST_KEY__, `${best}`);
  },
  settle(saved: number) {
    if (saved >= read()) localStorage.removeItem(__PENDING_BEST_KEY__);
  },
};

export default pendingBest;
