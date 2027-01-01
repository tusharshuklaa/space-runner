import { firebaseConfig } from "./firebase-config";
import loadCloud from "./load-cloud";
import { $ } from "./util";
import withTimeout from "./with-timeout";

type FetchScores = () => Promise<{ displayName: string; score: number }[]>;

// Only the newest refresh may draw, so a late answer never replaces a fresher one.
let latest = 0;

const fetchFromCloud: FetchScores = async () => (await loadCloud())!.fetchLeaderboard();

// Refreshes the global board once `saved` (a pending Personal Best write) settles.
export default async function showGlobalLeaderboard(
  saved: Promise<unknown>,
  fetchScores: FetchScores | null = firebaseConfig.projectId ? fetchFromCloud : null,
  timeoutMs = 8000,
): Promise<void> {
  if (!fetchScores) return;

  const run = ++latest;
  const list = $("#globalScores") as HTMLElement;
  const status = $("#globalStatus") as HTMLElement;
  ($("#globalBoard") as HTMLElement).classList.remove("hidden");
  // Short screens scroll the boards, so keyboards need to reach them.
  ($("#boards") as HTMLElement).tabIndex = 0;
  list.replaceChildren();
  status.textContent = "Loading...";

  try {
    // The write can fail after storing the best, so read either way.
    const scores = await withTimeout(saved.catch(() => {}).then(fetchScores), timeoutMs);
    if (run !== latest) return;

    list.replaceChildren(
      ...scores.map(({ displayName, score }) => {
        const row = document.createElement("li");
        const name = document.createElement("span");
        name.className = "globalName";
        name.textContent = `${displayName} `;
        name.title = displayName;
        const value = document.createElement("span");
        value.className = "globalScore";
        value.textContent = `— ${score}`;
        row.append(name, value);
        return row;
      }),
    );
    status.textContent = scores.length ? "" : "No global scores yet.";
  } catch (error) {
    if (run !== latest) return;
    console.warn("Global Leaderboard unavailable.", error);
    status.textContent = "Global scores unavailable.";
  }
}
