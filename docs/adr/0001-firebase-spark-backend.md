# Use Firebase Spark for optional profiles and scores

Space Runner must persist player profiles and scores with zero ongoing cost, guest-first (no sign-up wall), at low traffic. We chose Firebase Spark (Firestore + Authentication): it requires no payment method and can never bill, its free quotas (1 GiB storage, 50K reads / 20K writes per day, 50K monthly active users for anonymous/email/social sign-in) far exceed expected traffic, and anonymous auth auto-created per browser keeps guest play frictionless while allowing a later upgrade to Google/email sign-in.

## Considered Options

- **Supabase** — Postgres + Auth with a nicer DX, but free-tier projects pause after inactivity, which is hostile to an intermittently-played hobby game.
- **Convex** — built-in auth and good DX, but newer and less proven than Firebase for this shape.
- **Cloudflare Workers + D1** — generous free tier, but auth would have to be hand-rolled.
- **PocketBase** — free to self-host, but self-hosting a hobby game's database is not free in practice.

## Consequences

- Cloud Functions require the Blaze (paid) plan, so score validation is limited to client-side checks plus Firestore security rules; leaderboard scores are spoofable and accepted as such — a hobby-grade leaderboard, disclosed in the README.
- Vendor lock-in on Firebase is accepted: the zero-cost constraint outweighs portability.
- The README's "no user data is collected" claim must be updated when accounts ship.
