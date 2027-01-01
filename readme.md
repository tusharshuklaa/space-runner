# Space Runner

**SPACE RUNNER** is a web game based on concept of famous/infamous [FLAPPY BIRD](https://flappybird.io/). 😎

[![alt text](https://i.imgur.com/hbDhowI.png "Space Runner")](https://tusharshuklaa.github.io/space-runner/ "Play Space Runner Online")

## How to play

`CLICK anywhere` on the page **OR** press `SPACEBAR` | `Arrow-Up` | `w` to make the Ship Boost.

<center style="text-align: center">
<img alt="Space Runner" style="margin: auto;" src="./dist/assets/images/favicon.png" width="128"/>
</center>

Dodge the random space obstacles and pass through the visible openings. The more debris you pass through, the more you will score. You earn `10 points` for clearing one obstacle.

### Where to play

The game is temporarily hosted on github and can be played [here](https://tusharshuklaa.github.io/space-runner/).

### Features

* Space Theme
* Chiptune background music
* Settings to enable/disable music
* Button to reset Leaderboard
* Locally saved Leaderboard
* Easier than original Flappy Bird game ✌🏻😜

### Supported Devices for playing

Desktop browsers work in either orientation; mobile play requests fullscreen landscape where supported. Layouts are checked in Chromium from 320px wide; real phones are not tested yet.

### Screenshot

[![Space Runner Screenshot](https://i.imgur.com/2o2oKfhr.png "Space Runner")](https://tusharshuklaa.github.io/space-runner/ "Play Space Runner Online")

## Built With

* [Bun](https://bun.com/) - Package manager, bundler, dev server, and test runner
* [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript at Any Scale
* [Biome](https://biomejs.dev/) - Formatter and linter
* [Fallow](https://fallow.tools/) - Dead-code, duplication, and complexity analysis

## Privacy

Scores, music preference and the local Leaderboard are stored in your browser. Playing never requires signing in.

When cloud save is enabled, the game stores the following in Firebase (Google):

* **Guest** (no sign-in): an anonymous ID, your Personal Best and when it was last updated (`updatedAt`). If you choose a public name in Settings, it is stored with Firebase Authentication and shown publicly beside your Score.
* **Player** (only if you choose to sign in): additionally your email address and, for Google sign-in, your Google identity (such as name and profile picture) as provided by Google. Your Google profile name is used as your public name first; email Players get a generated nickname. You can edit your public name in Settings. Email sign-in passwords are handled by Firebase Authentication; the game never stores them.

No other personal data is collected by the game. If the site has Firebase App Check turned on, Google reCAPTCHA also checks your browser to block abuse, under Google's [Privacy Policy](https://policies.google.com/privacy) and [Terms](https://policies.google.com/terms).

### Public Leaderboard

Signing in publishes your public name and Personal Best to the global Leaderboard. Email sign-ups are published only after you open the verification link sent to you. Anyone can read an entry, which holds your chosen name, Score, when it was last updated and a random ID. It never holds your sign-in ID or email. A private record links that random ID to your Profile. A Guest's cloud Personal Best stays private until they choose and save a public name in Settings; that name and current and later Personal Bests then appear on the Leaderboard.

Before deploying named entries, clear documents in the public `leaderboard` collection once. Keep private `players` Profiles, `publicIds`, Personal Bests and local Scores; the reset is a rollout step, not game behavior.

Scores are sent by your browser and cannot be verified, so they can be spoofed. Treat the Leaderboard as a friendly, hobby-grade ranking.

### Signing out and deleting your account

Both are in Settings once you are signed in.

* **Sign out** makes you a new Guest. Scores on this device stay on the local Leaderboard but are not saved to the new Guest.
* **Delete account** asks you to confirm with your password or Google sign-in, then removes your account, Profile and public Leaderboard entry. Scores on this device stay. One record remains: your deleted sign-in ID and the deletion time, readable by no player, so that an old session cannot bring the data back.

If deletion stops half way, press **Delete account** again. A Guest record holds no email; it has a public name only after the Guest opts in from Settings. Guests cannot delete their cloud record from the game.

## Authors

* **Tushar Shukla**
  * [Github](https://github.com/tusharshuklaa)
  * [Codepen](https://codepen.io/tusharshukla)
  * [Stackoverflow](https://stackoverflow.com/users/2996624/tushar-shukla)
  * [Twitter](https://twitter.com/_Tushar_Shukla_)

## License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details

## Acknowledgments

* Inspired by this [video](https://www.youtube.com/watch?v=3SsYZDJdeXk&t=692s) by [ShawnJBeaton](www.twitter.com/ShawnJBeaton)
* Background music [Interstellar Fleet 1](https://opengameart.org/content/interstellar-fleet-1) by Zane Little Music and hit sound by [Juhani Junkala](https://opengameart.org/content/512-sound-effects-8-bit-style), both CC0 (see [audio licenses](dist/assets/audio/LICENSES.md))
* Pixel art is original, drawn by [scripts/generate-sprites.ts](scripts/generate-sprites.ts) (`bun run sprites`)
* Many other inspirations from [Codepen](https://codepen.io/)
* And the amazing [Google Fonts](https://fonts.google.com/)
