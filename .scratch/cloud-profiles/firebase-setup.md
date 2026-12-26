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

## Emulators (local, free)

Needs Node 22+ and Java 25+ on `PATH`.

- Tests: `bun run test:emulator` (ports 8080 and 9099 must be free). Plain `bun test` skips emulator tests.
- Play against emulators: set the config to `apiKey: "demo-key"`, `authDomain: "demo-space-runner.firebaseapp.com"`, `projectId: "demo-space-runner"`, `appId: "demo-app"` (do not commit), then run:

  ```sh
  npx -y firebase-tools@16.0.1 emulators:start --only auth,firestore --project demo-space-runner
  bun run dev
  ```
