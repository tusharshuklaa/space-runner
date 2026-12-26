# 02: Upgrade a Guest to a Player

**What to build:** A Guest can choose to sign in with Google or email/password, keep their existing Profile, and carry their Personal Best forward without losing local progress.

**Blocked by:** 01: Sync a Guest's private Personal Best.

**Status:** ready-for-agent

- [ ] Linking Google or email/password upgrades the current Guest identity without changing its Firebase UID.
- [ ] The higher of local and cloud Personal Bests wins; repeating an upgrade or merge does not duplicate or lower Profile data.
- [ ] Settings provide sign-in and account status controls; a one-time sign-in hint can be dismissed and is not shown again.
- [ ] README privacy disclosure explains anonymous data collection and the additional identity data stored after upgrade.
- [ ] Emulator tests cover account linking, upward merge, and preserving local progress when sign-in fails.
