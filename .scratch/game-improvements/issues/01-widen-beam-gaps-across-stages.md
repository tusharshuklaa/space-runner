# 01: Widen Beam Gaps across Stages

**What to build:** The Ship gets more room through early Beams, while later Stages keep their challenge and the hardest Gap stays at its current height.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] The starting Gap is 4.29 and configured Gap height shrinks through the existing Score-based Stage boundaries.
- [ ] At Score 400 and above, configured Gap height is 2.75 and never drops below it; each Beam keeps the Gap height selected when it spawns.
- [ ] Pure simulation tests cover the initial Gap, existing Stage boundaries, monotonic shrinkage, and the 2.75 floor.
