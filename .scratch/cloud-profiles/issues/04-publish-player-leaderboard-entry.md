# 04: Publish one Player entry to the Leaderboard

**What to build:** Upgraded Players can compare Personal Bests globally without exposing their Firebase UID or identity details; Guests remain private until they upgrade.

**Blocked by:** 02: Upgrade a Guest to a Player; 03: Restore a Player on another device.

**Status:** resolved

- [x] Only upgraded Players can publish a Leaderboard entry; anonymous Guests cannot.
- [x] Each Player has one stable random public ID across devices, separate from their Firebase UID.
- [x] Public entries expose only Score and update time, not UID, email, or name.
- [x] A higher Personal Best updates the Player's existing entry; lower Scores, retries, and concurrent updates cannot regress it or create duplicates.
- [x] Emulator tests verify public reads, Player-only writes, ownership, plausible Score limits, and the no-UID public data shape.

## Answer

Public `leaderboard/{publicId}` entry per Player with random ID claimed through `publicIds/`; rules allow only rising, plausible Scores.
Commits: 2275993 (merge e7c99d4); review fixes 37a36a7, 93b62d3 (merge b412601).

## Comments

2026-12-26: Publishing now needs `email_verified` (rules and client). Google Players already have it; email Players open the emailed link, so "upgraded Players can publish" means verified ones. Deleting an account removes the Profile, public ID and entry in one transaction.
