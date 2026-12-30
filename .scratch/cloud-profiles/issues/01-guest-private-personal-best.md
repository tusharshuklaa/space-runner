# 01: Sync a Guest's private Personal Best

**What to build:** A Guest can keep playing without signing up and see their Personal Best saved privately in the cloud on the same browser, while the existing local Leaderboard remains available offline.

**Blocked by:** None (can start immediately).

**Status:** resolved

- [x] A browser receives an anonymous Firebase identity automatically, without delaying or blocking gameplay.
- [x] The Guest's cloud Profile stores and returns their Personal Best; a lower Score never replaces a higher Personal Best.
- [x] Existing local scores remain intact and usable when Firebase is unavailable.
- [x] Firebase Spark setup steps are reproducible, and emulator tests verify that a Guest can access only their own private Profile.

## Answer

Anonymous sign-in and private `players/{uid}` Personal Best sync, loaded only when Firebase is configured; rules, emulator tests and `firebase-setup.md`.
Commits: 07ba8fd (merge a7dd2ed); review fixes 37a36a7, 93b62d3 (merge b412601).
