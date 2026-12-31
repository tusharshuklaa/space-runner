# 04: Resolve background-music redistribution rights

**What to build:** A background track that can be redistributed with the game, removing the current uncertainty around `bgMusic.ogg`.

**Blocked by:** None (can start immediately).

**Status:** resolved

- [x] Either document permission to redistribute the current track or replace it with a freely licensed track.
- [x] Record the chosen track's source and applicable license or permission with the asset.

## Comments

**2026-12-30, implementer**

Shipped: `bgMusic.ogg` is now "Interstellar Fleet 1" (loop version) by Zane Little Music, CC0, unmodified. `hit.mp3` had no known source, so it is now a CC0 sound by Juhani Junkala. Sources, licenses and sha256 are in `dist/assets/audio/LICENSES.md`. Paths are unchanged, so `app.ts` is too.

Evidence (headless Chromium):

- Music: 1,443,977 bytes (was 1,450,810), 88.6 s, peak -4.3 dBFS, RMS -20.9 dBFS, no clipped samples.
- Loop: sample jump 0.018 at the loop point, against a largest step of 0.32 inside the track. `<audio loop>` wrapped by itself and kept playing, with about 6.5 ms of silence near the wrap.
- Hit: 0.11 s, peak -12.3 dBFS (old file -12.2).
- Game at 1280x800, 390x844 and 844x390: with music on, music plays during the Run, stops at game over and the hit plays. With no saved preference nothing plays, as before.

Unproven: no human has listened to either file. Safari and Firefox were not tested. The new music is about 8 dB quieter (RMS) than the old track.
