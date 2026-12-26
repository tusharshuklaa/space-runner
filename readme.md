# Space Runner

**SPACE RUNNER** is a web game based on concept of famous/infamous [FLAPPY BIRD](https://flappybird.io/). 😎

[![alt text](https://i.imgur.com/hbDhowI.png "Space Runner")](https://tusharshuklaa.github.io/space-runner/ "Play Space Runner Online")

## How to play

`CLICK anywhere` on the page **OR** press `SPACEBAR` | `Arrow-Up` | `w` to make the character (_spaceship with a little alien_) jump.

<center style="text-align: center">
<img alt="Space Runner" style="margin: auto;" src="./dist/assets/images/ufo.svg" width="250"/>
</center>

Dodge the random space obstacles and pass through the visible openings. The more debris you pass through, the more you will score. You earn `10 points` for clearing one obstacle.

### Where to play

The game is temporarily hosted on github and can be played [here](https://tusharshuklaa.github.io/space-runner/).

### Features

* Space Theme
* Soothing background music
* Settings to enable/disable music
* Button to reset Leaderboard
* Locally saved Leaderboard
* Easier than original Flappy Bird game ✌🏻😜

### Supported Devices for playing

Currently the game is not much optimized to be played on mobile (haven't tested for tablet) and is only good for Desktop/Laptop. However the optimization is under development and soon would be available.

### Screenshot

[![Space Runner Screenshot](https://i.imgur.com/2o2oKfhr.png "Space Runner")](https://tusharshuklaa.github.io/space-runner/ "Play Space Runner Online")

## Built With

* [Bun](https://bun.com/) - Package manager, bundler, dev server, and test runner
* [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript at Any Scale
* [Biome](https://biomejs.dev/) - Formatter and linter
* [Fallow](https://fallow.tools/) - Dead-code, duplication, and complexity analysis

## Privacy

Scores, music preference and the local Leaderboard are stored in your browser. Playing never requires an account.

When cloud save is enabled, the game stores the following in Firebase (Google):

* **Guest** (no sign-in): an anonymous account ID, your Personal Best and when it was last updated (`updatedAt`).
* **Player** (only if you choose to sign in): additionally your email address and, for Google sign-in, your Google identity (such as name and profile picture) as provided by Google. Email sign-in passwords are handled by Firebase Authentication; the game never stores them.

No other personal data is collected by the game.

### Public Leaderboard

Signing in publishes your Personal Best to the global Leaderboard. Anyone can read an entry, which holds only the Score, when it was last updated and a random ID. It never holds your account ID, email or name. A private record links that random ID to your account. Guests are not published.

Scores are sent by your browser and cannot be verified, so they can be spoofed. Treat the Leaderboard as a friendly, hobby-grade ranking.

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
* Amazing background music [Jarico - Island](https://www.youtube.com/watch?v=opYAyx1Humc) from [No Copyright Sounds - Best OF](https://www.youtube.com/channel/UCSzcVCMElb5kfvJWqC6vH2Q)
* Images from [SVG Repo](https://www.svgrepo.com/)
* Many other inspirations from [Codepen](https://codepen.io/)
* And the amazing [Google Fonts](https://fonts.google.com/)
