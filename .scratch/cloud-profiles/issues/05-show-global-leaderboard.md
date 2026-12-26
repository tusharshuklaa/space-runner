# 05: Show a fresh global top 10

**What to build:** Players can compare the global top 10 with their local scores from the game-over view and can tell when cloud results are loading or unavailable.

**Blocked by:** 04: Publish one Player entry to the Leaderboard.

**Status:** ready-for-agent

- [ ] The game-over view presents the global top 10 separately from the local Leaderboard.
- [ ] Cloud results refresh when the game-over view opens and after the current Player's Personal Best is updated.
- [ ] Equal Scores have a consistent order so refreshes do not shuffle tied entries.
- [ ] Loading or cloud failure is visible; the local Leaderboard remains usable and is not presented as fresh global data.
- [ ] Tests verify top-10 ordering, tie stability, refresh behavior, and the local view remaining available when cloud reads fail.
