# Game improvements: wider Gaps, installable play, named Leaderboards, and `R` controls

Status: ready-for-agent

## Problem Statement

Space Runner has no installable app experience, and its local and global Leaderboards show Scores without names. Players need an easy way to identify entries and change their public name. The Beam Gap challenge also needs more room early in a Run while retaining the current hardest Gap. Keyboard players need an `R` shortcut for starting, restarting, and pausing, with the shortcut documented in Settings.

## Solution

Widen easy Gaps and reduce their height through the existing Score milestones until the current 2.75 minimum at Score 400. Make Space Runner installable and cache its local game assets for offline play. Show names beside local and global Leaderboard Scores, with distinct privacy behavior for Google Players, email Players, and Guests. Use `R` to start or restart outside a Run, pause during a Run, and resume a paused Run.

## User Stories

1. As a player starting a Run, I want wider early Gaps, so that I have more room to learn the Beam challenge.
2. As a returning player, I want Gaps to shrink as Score and difficulty increase, so that later Stages remain challenging.
3. As a skilled player, I want the smallest Gap to stay at the current 2.75 height, so that the hardest Stage does not become more difficult than today.
4. As a mobile player, I want to install Space Runner from my browser, so that I can launch it from my home screen.
5. As a player who has visited once, I want local gameplay and local Scores to work offline, so that a network outage does not stop a Run.
6. As an offline player, I want Settings to make clear that sign-in and the global Leaderboard need a connection, so that I understand which features are unavailable.
7. As a player reading either Leaderboard, I want to see a name beside each Score, so that I can recognize who earned it.
8. As a Google Player, I want my Google profile name to appear initially, so that I do not need to enter it again.
9. As a Google Player, I want a clear notice that my profile name appears publicly and can be changed in Settings, so that I can choose a more private name.
10. As an email Player, I want a generated nickname that can appear after I verify my email, so that my email address is not used as my public name.
11. As a Guest, I want a private generated nickname on my local Leaderboard, so that local Scores have a name without publishing my identity.
12. As a Guest, I want to choose a public name in Settings, so that I can opt into the global Leaderboard when I am ready.
13. As a Guest who opts in, I want my current cloud Personal Best and later Personal Bests to appear under my chosen name, so that choosing a name has an immediate effect.
14. As a Player or named Guest, I want a name change to update my existing global entry without changing its Score, so that I can replace a name for privacy at any time.
15. As a player, I want my current name shown beside each of my local top-five Scores, so that local and global boards use the same visible identity.
16. As a player, I want my email and Firebase UID kept out of public Leaderboard entries, so that the board exposes only the chosen display name and Score.
17. As a player whose existing Personal Best predates named entries, I want my private Personal Best retained when old public rows are cleared, so that a schema reset does not erase my progress.
18. As a keyboard player at the start screen, I want `R` to start a Run, so that I can begin without moving focus to Play.
19. As a player at game over, I want `R` to restart, so that I can quickly try again.
20. As a player during countdown or active play, I want `R` to pause, so that I can stop the Run from the keyboard.
21. As a paused player, I want `R` to resume the same Run, so that pausing does not discard its Score or state.
22. As a player during the death animation, I want `R` ignored, so that it does not interrupt the Run's ending state.
23. As a player returning to the game later, I want the full controls listed permanently in Settings, so that I can check them again when needed.
24. As a maintainer, I want Gap and cloud-name rules tested at existing behavioral seams, so that the change stays verifiable without testing rendering internals.

## Implementation Decisions

- Use the existing Score-based Stage boundaries. Set the starting Gap to 4.29 (3.3 × 1.3) and stretch the existing Gap range above its 2.75 floor proportionally. Keep the Stage boundaries unchanged; the configured Gap reaches 2.75 at Score 400 and stays there. Each Beam keeps the Gap height selected when it spawns.
- Add a web app manifest and install icons, and register a service worker for the static app shell and same-origin game assets. Use standalone launch behavior. Do not cache Firebase Auth or Firestore responses. Offline play uses the local game and local Leaderboard; cloud sign-in and global Leaderboard show their existing unavailable state until connectivity returns.
- Local Leaderboard rows show the current local nickname alongside each Score. A Guest gets a generated nickname stored locally; that nickname is not public.
- Global Leaderboard rows contain a display name and Score under the existing random public ID. They do not contain a Firebase UID or email. Keep existing email verification requirements for email Players.
- Initialize a Google Player's display name from their Google profile. Explain immediately after sign-in that this name is public and can be edited in Settings. Store later edits as the Player's display name and update the public row at the same Score.
- Give an email Player a generated, non-email-derived nickname. Publish the name and Personal Best after email verification.
- A Guest remains absent from the global Leaderboard until they choose a public name in Settings. Saving that name opts them in and publishes their current cloud Personal Best plus future Personal Bests. A later name edit updates the existing public row immediately.
- Validate display names as trimmed, non-empty text with a bounded length, enforce the same boundary in Firestore rules, and render names as text. Duplicate display names are allowed.
- Clear existing documents in the public `leaderboard` collection once before named entries go live. Preserve private Profile documents, their Personal Bests and public IDs, and all local Scores. This reset is a one-time rollout operation, not app behavior.
- Add `R` to the existing keyboard handling: idle and game-over start/restart, countdown and play pause, paused resumes, and dying ignores it. Keep existing guards that prevent gameplay keys from activating while Settings, overlays, or editable controls have focus. Explain `R` in the start-screen controls and the persistent Settings “How to play” section.
- During implementation, update the cloud privacy copy and domain docs to match public names and Guest opt-in. This deliberately supersedes the current cloud-profile rule that public entries have no name and that Guests never appear on the global Leaderboard. The Firebase Spark cost and client-submitted Score constraints in ADR-0001 stay unchanged.

## Testing Decisions

- Good tests assert observable Score progression, public display data, privacy boundaries, and keyboard outcomes rather than renderer or Firebase SDK internals.
- Extend the pure simulation difficulty tests to assert the initial 4.29 Gap, values at existing Stage boundaries, monotonic shrinkage, and the 2.75 floor at Score 400 and above.
- Use Firebase emulator behavior tests for generated email nicknames, verification-gated publishing, Guest name opt-in and immediate publication of an existing Personal Best, same-Score name edits, public document shape, and Firestore write validation.
- Use the existing markup and pause-controller test seams where they cover Settings controls and pause state. Do not add a browser automation dependency just for this change.
- Manually check desktop and mobile browser behavior: all `R` states, controls in Settings, PWA installation, launch and local gameplay offline after an online visit, and unavailable cloud features while offline.
- Prior art includes the pure difficulty tests, cloud publish/fetch and Firestore rules tests, global Leaderboard rendering tests, Settings markup tests, and pause-controller tests.

## Out of Scope

- Changing Score values, local top-five retention, cloud Personal Best merge behavior, or the email verification policy.
- A separate hide-from-Leaderboard setting, unique-name enforcement, or display-name moderation.
- Offline cloud authentication, offline synchronization guarantees, multiplayer, or new online services.
- Clearing private Profiles, private Personal Bests, or local Scores as part of the public Leaderboard reset.

## Further Notes

- Google profile names and user-entered public names can identify a person. The Settings notice and editable name are part of the privacy contract; the README and cloud profile documentation must say that names are public.
- Existing public rows cannot be matched to account names through the public random IDs. The approved one-time public-row reset avoids inventing names or attempting to expose private Profile data.
- The current glossary says Guests never appear on the Leaderboard, and the cloud profile spec says public rows contain no names. The implementation must update those domain statements to reflect explicit Guest opt-in and named public rows.
