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
The action that destroys **Debris** with a projectile.
_Avoid_: shoot, shot

**Beam**:
A barrier spanning the **Corridor** with a single **Gap**; **Fire** cannot destroy it, and clearing it earns **Score**.
_Avoid_: pipe, obstacle, wall

**Gap**:
The opening in a **Beam** that the **Ship** must fly through.
_Avoid_: hole, opening, passage

**Debris**:
A destructible obstacle drifting inside the **Corridor**; **Fire** destroys it for bonus **Score**, and colliding with undestroyed **Debris** ends the **Run**.
_Avoid_: asteroid, rock, obstacle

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

**Score**:
Points earned during a **Run** — clearing a **Beam** and destroying **Debris** each award points.
_Avoid_: points

**Personal Best**:
The highest **Score** ever achieved by a **Player** or **Guest**.
_Avoid_: high score, best score

**Leaderboard**:
The global ranking of **Personal Bests** across all **Players**.
_Avoid_: scoreboard, top scores, ranking

**Guest**:
Someone playing without signing in. Their local scores stay on the device; with cloud save on, their browser gets an anonymous ID (UID) and their **Personal Best** is also saved privately in the cloud under it. A **Guest** is never on the **Leaderboard**.
_Avoid_: anonymous user, visitor

**Player**:
Someone signed in with Google or email, usually a **Guest** who upgraded. Their **Profile** follows them across devices and their **Personal Best** is published to the **Leaderboard**.
_Avoid_: user, account, member

**Profile**:
The persistent cloud record of a **Guest** or **Player**: identity and **Personal Best**.
_Avoid_: account, user data, save file
