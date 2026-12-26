# 05: Show a fresh global top 10

**What to build:** Players can compare the global top 10 with their local scores from the game-over view and can tell when cloud results are loading or unavailable.

**Blocked by:** 04: Publish one Player entry to the Leaderboard.

**Status:** resolved

- [x] The game-over view presents the global top 10 separately from the local Leaderboard.
- [x] Cloud results refresh when the game-over view opens and after the current Player's Personal Best is updated.
- [x] Equal Scores have a consistent order so refreshes do not shuffle tied entries.
- [x] Loading or cloud failure is visible; the local Leaderboard remains usable and is not presented as fresh global data.
- [x] Tests verify top-10 ordering, tie stability, refresh behavior, and the local view remaining available when cloud reads fail.

## Answer

Global top 10 beside the local board on game over, refreshed after the pending best write and after sign-in, with loading/error/empty states.
Commits: 0a4ea90 (merge 5f9c17f); review fixes e4cadf3, 601b121 (merge 0641238).
