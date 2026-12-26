import { __LAST_PLAYER_KEY__, __PENDING_BEST_KEY__, __SYNC_SINCE_KEY__ } from "../constants";

// Scores made so far belong to the leaving Player: they stay on the board but never sync again.
export default function forgetPlayer() {
  localStorage.setItem(__SYNC_SINCE_KEY__, `${Date.now()}`);
  localStorage.removeItem(__PENDING_BEST_KEY__);
  localStorage.removeItem(__LAST_PLAYER_KEY__);
}
