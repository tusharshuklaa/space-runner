# 03: Restore a Player on another device

**What to build:** A Player can sign in on a new browser and recover their existing Profile, while keeping any better Score earned locally on that device.

**Blocked by:** 02: Upgrade a Guest to a Player.

**Status:** resolved

- [x] Signing in with an existing Google or email/password credential restores the existing Player Profile instead of creating a second Player.
- [x] Local and anonymous Guest Personal Bests merge upward into the restored Profile; a lower local Score never replaces a higher cloud Personal Best.
- [x] If a credential is already linked to another Player, the Guest can sign in to that Player and retain local progress.
- [x] Repeated sign-in is safe, and failed sign-in leaves local scores available.
- [x] Emulator tests cover existing-account restoration, credential conflicts, merge behavior, and failure without local data loss.

## Answer

Sign-in with a used credential switches to that Player; Guest and local bests merge upward and survive a failed save.
Commits: b1db448 (merge dd69f73); review fixes 37a36a7, 93b62d3 (merge b412601).
