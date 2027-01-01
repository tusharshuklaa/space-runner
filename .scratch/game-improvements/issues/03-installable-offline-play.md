# 03: Make Space Runner installable and playable offline

**What to build:** After visiting online, players can install Space Runner and keep local play and local Scores available without a network connection.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Browsers can install Space Runner and launch it in standalone mode with install icons.
- [ ] The service worker caches the static app shell and same-origin game assets for offline play, without caching Firebase Auth or Firestore responses.
- [ ] Offline local gameplay and local Scores work after an online visit; Settings explains that cloud sign-in and the global Leaderboard need a connection, and cloud features show their unavailable state offline.
- [ ] Manual checks cover desktop and mobile installation, launch, and offline gameplay after an online visit.
