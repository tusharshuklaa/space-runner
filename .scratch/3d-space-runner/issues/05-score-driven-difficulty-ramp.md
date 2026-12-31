# 05: Score-driven difficulty ramp

**What to build:** A smooth, Score-driven difficulty progression that ramps forward travel speed, Beam Gap tightness, and Debris density up to a fair ceiling as a Run progresses, resetting cleanly on every new Run.

**Blocked by:** 02: Beams, Gap navigation, +10 Score, and crash death; 03: Debris, Fire controls, pooled projectiles, +5 Score, and Fire SFX

**Status:** ready-for-agent

- [ ] Forward Corridor travel speed, Beam Gap tightness, and Debris spawn density scale smoothly with the current Run's Score along a continuous curve capped at an explicit ceiling.
- [ ] At maximum difficulty (ceiling), Beam Gaps remain comfortably passable by the Ship and Debris patterns remain clearable with Fire or dodging without unavoidable overlap with Beams.
- [ ] Starting a new Run resets difficulty cleanly back to baseline initial values.
- [ ] Headless `bun test` coverage verifies monotonic scaling from baseline to ceiling, strict ceiling clamping at high Scores, Ship passability through ceiling-tight Gaps, and reset between Runs.
