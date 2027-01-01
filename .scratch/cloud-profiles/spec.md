# Cloud profiles: optional sign-in, saved scores

Status: resolved
Depends on: none for the backend itself (Firebase project setup is manual console work); the client module can be built against whatever game build is current, and the 3D spec reuses it.

## Problem Statement

Today, Score and Personal Best live only in browser localStorage (`tsSRLB`, `tsSRMP`). A player who switches device, clears storage, or uses a new browser loses everything, and there is no way to see how a Run compares to other people's. The maintainer wants optional sign-in that saves Profile and scores with zero ongoing cost, while Guests keep playing frictionlessly with no sign-up wall.

## Solution

Firebase Spark (ADR-0001): every browser gets an anonymous account automatically on first load (zero friction), optionally upgradeable to Google or email sign-in to carry the Profile across devices. Firestore stores each Player's Profile (Personal Best) in a private document and a public Leaderboard collection of the top 10 named Personal Bests. Guests keep the local Leaderboard and can opt into the public board by choosing a name. On first sign-in, local scores merge upward into the cloud. The README privacy section is updated to reflect the new data handling.

## User Stories

1. As a Guest, I want to keep playing and scoring with zero setup, so that the game never blocks fun behind an account.
2. As a player, I want my Personal Best saved to the cloud automatically, so that I don't lose it when I switch device or clear my browser.
3. As a player on a new device, I want to sign in with Google or email and get my Profile back, so that my history follows me.
4. As a player, I want my local scores merged into my cloud Profile on first sign-in, so that signing in late doesn't cost me today's best.
5. As a player, I want to see the global Leaderboard (top 10), so that I can compare my Runs with others.
6. As a player, I want cloud scores shown distinctly from local ones, so that I always know which board I'm looking at.
7. As a privacy-conscious player, I want to know exactly what is stored about me, so that I can decide whether to sign in.
8. As a player, I want sign-in to be optional and dismissible, so that I'm never nagged.
9. As a maintainer, I want security rules that limit what a client can write, so that a hacked client can't corrupt the database.
10. As a maintainer, I want the whole stack to run on Firebase Spark with no payment method, so that cost stays at zero and can never become a bill.
11. As a maintainer, I want the auth flow and rules tested against the Firebase emulator, so that behavior is verified without burning free-tier quota.
12. As a maintainer, I want the Firebase console setup steps written down, so that project creation is reproducible and not tribal knowledge.

## Implementation Decisions

- Provider: Firebase Spark per ADR-0001. Project setup is manual console work, recorded as a reproducible checklist in this spec's folder: create project → enable Anonymous, Google, and Email/Password auth → enable Firestore → copy web config keys into the client config.
- Auth: anonymous sign-in runs automatically on first load; the upgrade path links a Google or email/password credential to the existing anonymous UID. Email-link sign-in is capped at 5/day on Spark — do not use it; use Google + email/password.
- Data model (Firestore):
  - `players/{uid}` (private): `personalBest` (number), `updatedAt`, and `publicId` after publication. Readable/writable only by that uid.
  - `leaderboard/{randomPublicId}` (public read): `displayName`, `score` (number), and `updatedAt`. The public row contains no Firebase UID or email. Player display names live in Firebase Auth: Google names initialize from the Google profile, email Players get a generated nickname, and both can edit their public name in Settings.
- Security rules: own-document-only writes for `players/`; leaderboard publicly readable; leaderboard writes require authentication and a plausible score range (e.g. ≤ 100 000). Cloud Functions are Blaze-only (paid), so server-side validation is impossible on Spark — spoofable scores are accepted as a hobby-grade leaderboard and disclosed (ADR-0001 consequences, README).
- Guest opt-in: a Guest has no public entry until they choose and save a public name in Settings. Saving the name publishes their existing cloud Personal Best and later bests under their random public ID; changing the name updates that entry at the same Score. The public row contains only the name, Score and update time, never the Guest UID or email. The private Profile and public ID remain tied to the anonymous UID.
- Guest merge: on sign-in upgrade, read the local `tsSRLB` best; if greater than the cloud `personalBest`, write it. The local board remains as an offline mirror and keeps working when offline.
- UI: sign-in button + account chip in the settings modal; global Leaderboard section in the game-over overlay beside the local top-5; a "sign in to save progress" hint shown once after the first Run, dismissible and never repeated. Music preference stays local-only (not synced).
- README/disclaimer updated: data collected = anonymous UID, Personal Best, updatedAt; plus a chosen name if a Guest opts in or email/Google identity if the player upgrades. Public names appear on the Leaderboard and remain editable in Settings.
- Before named entries go live, manually clear documents in the public `leaderboard` collection only. Keep private `players` Profiles, `publicIds`, Personal Bests and local Scores.
- Quota headroom: Spark caps (50K reads / 20K writes per day, 50K MAU, 3K DAU per provider) are far above expected low traffic; exceeding them stops the product for the month without billing — acceptable for a hobby game.

## Testing Decisions

- Rules and merge logic are tested against the Firebase emulator (free, local) with `bun test`: own-doc-only writes, leaderboard write range checks, merge-upward behavior, anonymous→Google upgrade preserving the UID.
- Good tests verify external behavior (what a client can and cannot write, what a merge produces), not Firebase SDK internals.
- No prior art in the repo; this spec establishes the emulator-test convention.
- Manual check: play as Guest → sign in → verify Profile and merge on a second browser.

## Out of Scope

- Friend systems, social features, verified (unspoofable) scores, automated global-Leaderboard reset tooling, music-preference sync, offline cloud caching beyond the localStorage mirror.

## Further Notes

- Score spoofability is the known limit of the free tier: without Blaze/Functions, leaderboard scores cannot be cryptographically verified; range rules limit the damage. The upgrade path, if it ever matters, is Blaze + a validation function — explicitly rejected for now because it costs money.
- Anonymous accounts accumulate over time (instrumentless limit: 100 million) — fine at low traffic; a cleanup policy is a follow-up, not this spec.
- This spec is game-rewrite-agnostic by design: build the client module against the current 2D game; the 3D spec wires the same module in.
