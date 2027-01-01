# 06: Show current names beside local Scores

**What to build:** Each local top-five Score shows the current identity name, so local and global Leaderboards use the same visible name.

**Blocked by:** 04: Publish named Scores for signed-in Players; 05: Let Guests opt into the global Leaderboard

**Status:** ready-for-agent

- [ ] Each local top-five Score shows the Player’s current display name or the Guest’s current local nickname.
- [ ] A Guest receives a generated nickname stored locally; it is private and does not publish to the global Leaderboard unless the Guest opts in.
- [ ] Changing the current name updates names shown beside existing local Scores without changing their Scores.
- [ ] Local Leaderboard tests cover Guest nicknames, current-name display, and text-safe rendering.
