# 04: Publish one Player entry to the Leaderboard

**What to build:** Upgraded Players can compare Personal Bests globally without exposing their Firebase UID or identity details; Guests remain private until they upgrade.

**Blocked by:** 02: Upgrade a Guest to a Player; 03: Restore a Player on another device.

**Status:** ready-for-agent

- [ ] Only upgraded Players can publish a Leaderboard entry; anonymous Guests cannot.
- [ ] Each Player has one stable random public ID across devices, separate from their Firebase UID.
- [ ] Public entries expose only Score and update time, not UID, email, or name.
- [ ] A higher Personal Best updates the Player's existing entry; lower Scores, retries, and concurrent updates cannot regress it or create duplicates.
- [ ] Emulator tests verify public reads, Player-only writes, ownership, plausible Score limits, and the no-UID public data shape.
