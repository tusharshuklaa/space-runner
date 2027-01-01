# Space Runner

The domain language of Space Runner — an endless 3D space runner where a **Ship** flies the **Corridor**, boosted past **Beams** and fired at **Debris**, while the **Black Hole** below pulls it down.

## Language

### The run

**Ship**:
The player's spaceship, controlled throughout a **Run**.
_Avoid_: character, player, UFO

**Boost**:
The upward impulse that lifts the **Ship**; one press, one lift.
_Avoid_: jump, flap, leap

**Fire**:
The action that launches one projectile per press, destroying **Debris** or cracking a **Block**.
_Avoid_: shoot, shot

**Beam**:
A barrier of glowing energy spanning the full height of the **Corridor**, with a single **Gap**. **Fire** can open a **Breach** in it but never destroys it whole.
_Avoid_: pipe, pillar, obstacle, wall

**Gap**:
The opening every **Beam** arrives with, and the comfortable way through it.
_Avoid_: hole, opening, passage

**Block**:
A section of a **Beam**, half as tall as the **Gap**, that cracks under **Fire** and gives way to a **Breach**.
_Avoid_: segment, tile, brick

**Breach**:
An opening the player makes in a **Beam** by breaking a **Block**. Beside the **Gap** it widens it; elsewhere it is a tight squeeze for the **Ship**.
_Avoid_: hole, gap, second gap

**Debris**:
A destructible hazard inside the **Corridor**, in three kinds: **Rock**, **Heavy** and **Drifter**. **Fire** destroys it for bonus **Score**, and colliding with it ends the **Run**.
_Avoid_: asteroid, obstacle

**Rock**:
**Debris** that holds its height and breaks in one hit.
_Avoid_: asteroid, normal debris

**Heavy**:
Large **Debris** that takes several hits to destroy.
_Avoid_: boss, tank, big rock

**Drifter**:
**Debris** that moves up and down as the **Ship** approaches.
_Avoid_: mover, floater

**Corridor**:
The volume of space the **Ship** travels through during a **Run**.
_Avoid_: lane, track, level, zone

**Black Hole**:
The gravity well beneath the **Corridor** that constantly pulls the **Ship** downward — the in-world reason the **Ship** falls.
_Avoid_: pit, abyss, vortex (vortex is its visual, not the term)

**Event Horizon**:
The depth beneath the **Corridor** at which the **Black Hole** swallows the **Ship**, ending the **Run**.
_Avoid_: floor, ground, death line, bottom

### Scoring & Profiles

**Run**:
A single play session, from the first **Boost** until the **Ship** is swallowed or crashes.
_Avoid_: game, session, life, attempt

**Stage**:
A **Score** range within a **Run** that sets how fast the **Ship** flies and which hazards appear.
_Avoid_: level, checkpoint, difficulty

**Score**:
Points earned during a **Run** — clearing a **Beam** and destroying **Debris** each award points.
_Avoid_: points

**Personal Best**:
The highest **Score** ever achieved by a **Player** or **Guest**.
_Avoid_: high score, best score

**Leaderboard**:
The global ranking of named **Personal Bests** across **Players** and Guests who opt in.
_Avoid_: scoreboard, top scores, ranking

**Guest**:
Someone playing without signing in. Their local scores stay on the device; with cloud save on, their browser gets an anonymous ID (UID) and their **Personal Best** is also saved privately in the cloud under it. A **Guest** stays off the **Leaderboard** until they choose and save a public name in Settings; then their cloud **Personal Best** and later bests appear under that name.
_Avoid_: anonymous user, visitor

**Player**:
Someone signed in with Google or email, usually a **Guest** who upgraded. Their **Profile** follows them across devices and their public name and **Personal Best** appear on the **Leaderboard** after email verification when signing in with email.
_Avoid_: user, account, member

**Profile**:
The persistent cloud record of a **Guest** or **Player**: identity and **Personal Best**.
_Avoid_: account, user data, save file
