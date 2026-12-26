# 03: Restore a Player on another device

**What to build:** A Player can sign in on a new browser and recover their existing Profile, while keeping any better Score earned locally on that device.

**Blocked by:** 02: Upgrade a Guest to a Player.

**Status:** ready-for-agent

- [ ] Signing in with an existing Google or email/password credential restores the existing Player Profile instead of creating a second Player.
- [ ] Local and anonymous Guest Personal Bests merge upward into the restored Profile; a lower local Score never replaces a higher cloud Personal Best.
- [ ] If a credential is already linked to another Player, the Guest can sign in to that Player and retain local progress.
- [ ] Repeated sign-in is safe, and failed sign-in leaves local scores available.
- [ ] Emulator tests cover existing-account restoration, credential conflicts, merge behavior, and failure without local data loss.
