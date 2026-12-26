# 01: Sync a Guest's private Personal Best

**What to build:** A Guest can keep playing without signing up and see their Personal Best saved privately in the cloud on the same browser, while the existing local Leaderboard remains available offline.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] A browser receives an anonymous Firebase identity automatically, without delaying or blocking gameplay.
- [ ] The Guest's cloud Profile stores and returns their Personal Best; a lower Score never replaces a higher Personal Best.
- [ ] Existing local scores remain intact and usable when Firebase is unavailable.
- [ ] Firebase Spark setup steps are reproducible, and emulator tests verify that a Guest can access only their own private Profile.
