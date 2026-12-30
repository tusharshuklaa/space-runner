# Firebase setup checklist

Stays on Spark: never add a billing account.

## Create the project

1. [Firebase console](https://console.firebase.google.com/) → Add project (Analytics not needed). Plan must read **Spark**.
2. Build → Authentication → Get started → Sign-in method: enable **Anonymous**, **Google**, **Email/Password**. Leave email link off.
3. Authentication → Settings → Authorized domains: add `localhost` and `tusharshuklaa.github.io`. Keep User account linking at one account per email (default), or one person can end up with two Players.
4. Build → Firestore Database → Create database → Standard edition, **production mode**.
5. Publish rules (repo root is the source of truth, do not edit them in the console):

   ```sh
   npx -y firebase-tools@16.0.1 login
   npx -y firebase-tools@16.0.1 deploy --only firestore:rules --project <project-id>
   ```

6. Project settings → Your apps → Web → register app (no Hosting). Copy `apiKey`, `authDomain`, `projectId`, `appId` into `src/scripts/firebase-config.ts`. These values are public; the rules are the protection.
7. Rebuild (`bun run build:prod`) and commit `dist/game.js` together with `dist/chunks/` (`git add -A dist`, so chunks the build removed are dropped too). Repeat after any change under `src/`.

Empty config = game runs local-only and loads no Firebase code.

## Harden the project (console, free)

- **Redeploy rules** after any change to `firestore.rules` (step 5), before publishing the matching build. Entries published earlier by unverified emails stay; delete them in the console if unwanted.
- **API key**: [Google Cloud console](https://console.cloud.google.com/apis/credentials) → the Firebase browser key → Application restrictions → Websites: `https://tusharshuklaa.github.io/*`, `https://<project-id>.firebaseapp.com/*` (authDomain: Google popup, verification and reset pages), `http://localhost:3000/*`. Then check Google sign-in and a reset link.
- **Password policy**: Authentication → Settings → Password policy → minimum 8, enforcement **Require**. Leave "force upgrade on sign-in" off so older passwords still work.
- **Email enumeration protection**: Authentication → Settings → User actions → turn on.
- **App Check** (optional): create a reCAPTCHA **v3** key for `tusharshuklaa.github.io`; App Check → register the web app with its secret key; put the site key in `appCheckSiteKey` and rebuild. Watch the metrics, then **Enforce** for Cloud Firestore. Empty key = off; emulators never use it. Running the real project from `localhost` then needs a debug token.
- **Shared origin**: every page under `tusharshuklaa.github.io` shares this origin, so any of them can read this game's local Scores and sign-in tokens. Host only trusted code there, or give the game its own domain.

## Emulators (local, free)

Needs Node 22+ and Java 25+ on `PATH`.

- Tests: `bun run test:emulator` (ports 8080 and 9099 must be free). Plain `bun test` skips emulator tests.
- Play against emulators: set the config to `apiKey: "demo-key"`, `authDomain: "demo-space-runner.firebaseapp.com"`, `projectId: "demo-space-runner"`, `appId: "demo-app"`, `appCheckSiteKey: ""` (do not commit), then run the commands below. Use `bun run dev`: it drops the Content-Security-Policy, which blocks local emulators on the built page. Verification and reset links appear in the emulator terminal.

  ```sh
  npx -y firebase-tools@16.0.1 emulators:start --only auth,firestore --project demo-space-runner
  bun run dev
  ```
