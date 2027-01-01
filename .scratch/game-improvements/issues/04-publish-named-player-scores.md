# 04: Publish named Scores for signed-in Players

**What to build:** Google and verified email Players can appear on the global Leaderboard under an editable display name, with public entries containing only that name and Score.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Google Players start with their Google profile name and see a clear notice that it is public and editable in Settings; email Players receive a generated nickname that is not derived from their email.
- [ ] Verified email Players and Google Players publish their Personal Best with a display name; unverified email Players do not publish until verification.
- [ ] Settings accepts trimmed, non-empty display names within a bounded length; Firestore rules enforce the same boundary, duplicate names are allowed, and names render as text.
- [ ] Changing a Player’s name updates their existing public entry at the same Score. Public entries use the existing random public ID and contain display name and Score, with no Firebase UID or email.
- [ ] Emulator tests cover generated email nicknames, verification-gated publishing, name edits at the same Score, public document shape, and Firestore write validation.
- [ ] README and cloud Profile docs explain public Player names and edits. Before named entries go live, existing documents in the public `leaderboard` collection are cleared once while private Profiles, Personal Bests, public IDs, and local Scores remain intact.
