# 05: Let Guests opt into the global Leaderboard

**What to build:** A Guest can choose a public name in Settings to publish their cloud Personal Best and keep future Scores under that name.

**Blocked by:** 04: Publish named Scores for signed-in Players

**Status:** ready-for-agent

- [ ] A Guest remains absent from the global Leaderboard until they choose and save a valid public name in Settings.
- [ ] Saving a name publishes the Guest’s current cloud Personal Best and later Personal Bests; changing it updates the existing public entry without changing its Score.
- [ ] Public Guest entries expose only display name and Score under the existing random public ID, with no Firebase UID or email.
- [ ] Emulator tests cover opt-in, immediate publication of an existing Personal Best, later Personal Bests, same-Score name edits, and public document shape.
- [ ] Glossary and privacy docs explain that Guest names are private until the Guest opts into the global Leaderboard.
