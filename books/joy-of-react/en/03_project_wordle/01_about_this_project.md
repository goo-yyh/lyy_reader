# About This Project

![Project Wordle cover](../../images/03_project_wordle_01_cover.png)

This project combines React components, state, forms, iteration, and conditional styling in a simplified clone of the word game [Wordle](https://www.nytimes.com/games/wordle/index.html).

## Game rules

The application chooses a five-letter English word. The player has six attempts, and each submitted five-letter guess receives per-letter feedback:

- Green means the letter and position are both correct.
- Yellow means the answer contains the letter in another position.
- Gray means the answer does not contain another unused occurrence of that letter.

The player wins by finding the answer within six attempts and loses after the sixth incorrect guess.

This version differs from the original game in two main ways:

- It provides a real text input below the board instead of requiring an on-screen keyboard. Native input supports hardware keyboards, input methods, and assistive technology.
- The original publishes one shared answer each day; this project chooses an answer when the page loads.

## Project goals

The finished application should accept and validate guesses, display a six-row board, evaluate repeated letters correctly, derive the win/loss state, and prevent further submissions after the game ends.

The work is divided into five dependent exercises. Each step should leave the current behavior verifiable before the next responsibility is added.
