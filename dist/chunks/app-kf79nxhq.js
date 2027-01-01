// src/scripts/constants.ts
var __LEADERBOARD_KEY__ = "tsSRLB";
var __MUSIC_PREF_KEY__ = "tsSRMP";
var __SIGN_IN_HINT_KEY__ = "tsSRSH";
var __PENDING_BEST_KEY__ = "tsSRPB";
var __SYNC_SINCE_KEY__ = "tsSRSS";
var __LAST_PLAYER_KEY__ = "tsSRLP";
var __LOCAL_NAME_KEY__ = "tsSRLN";
var __MAX_SCORE__ = 1e5;

// src/scripts/is-score.ts
function isScore(value) {
  return Number.isInteger(value) && value > 0 && value <= __MAX_SCORE__;
}

// src/scripts/cloud/pending-best.ts
var read = () => {
  const value = Number(localStorage.getItem(__PENDING_BEST_KEY__));
  return isScore(value) ? value : 0;
};
var pendingBest = {
  read,
  keep(best) {
    if (isScore(best) && best > read())
      localStorage.setItem(__PENDING_BEST_KEY__, `${best}`);
  },
  settle(saved) {
    if (saved >= read())
      localStorage.removeItem(__PENDING_BEST_KEY__);
  }
};
var pending_best_default = pendingBest;

// src/scripts/read-local-board.ts
function readLocalBoard() {
  try {
    const entries = JSON.parse(localStorage.getItem(__LEADERBOARD_KEY__) ?? "[]");
    if (!Array.isArray(entries))
      return [];
    return entries.filter((entry) => isScore(Object.values(entry ?? {})[0]));
  } catch {
    return [];
  }
}

// src/scripts/with-timeout.ts
async function withTimeout(work, ms) {
  let timer;
  try {
    return await Promise.race([
      work,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(Object.assign(new Error("Timed out"), { code: "cloud/timeout" })), ms);
      })
    ]);
  } finally {
    clearTimeout(timer);
  }
}

// src/scripts/read-local-best.ts
function readLocalBest() {
  const since = Number(localStorage.getItem(__SYNC_SINCE_KEY__));
  const scores = readLocalBoard().map((entry) => Object.entries(entry)[0]).filter(([time]) => Number(time) > since).map(([, score]) => score);
  return Math.max(0, ...scores);
}

export { __LEADERBOARD_KEY__, __MUSIC_PREF_KEY__, __SIGN_IN_HINT_KEY__, __PENDING_BEST_KEY__, __SYNC_SINCE_KEY__, __LAST_PLAYER_KEY__, __LOCAL_NAME_KEY__, withTimeout, isScore, readLocalBoard, readLocalBest, pending_best_default };
