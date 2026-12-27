# Reaction Time Test

A simple browser game that measures how fast you react. The box turns from red to green after a random wait, and you click as quickly as you can. After 5 attempts it shows your best and average reaction time.

**Live demo:** _https://sanjay-7070.github.io/reaction-time-test/_

![Screenshot](screenshot.png)

## How to play

1. Click the box to begin. It turns **red**. Wait.
2. After a random delay of 2 to 8 seconds, it turns **green-yellow** and says "Click!!".
3. Click as fast as you can. Your reaction time appears in milliseconds.
4. Repeat for 5 attempts. The box turns purple, and your **best** and **average** time are shown.
5. Click again to start a new game.

## Features

- Random delay so you cannot predict the signal
- Reaction time measured in milliseconds
- Attempt counter (1/5 to 5/5)
- Best and average time after each game of 5 attempts

## Built with

- HTML
- CSS
- JavaScript (DOM manipulation, `setTimeout`, `Date.now()`, arrays)

## Run it locally

1. Download or clone this repository.
2. Open `index.html` in any web browser. No installation is needed.

## Project structure

```
reaction-time-test/
  index.html   page structure
  style.css    styling
  index.js     game logic
```

## What I learned

- Handling click events and updating the page with JavaScript
- Using `setTimeout` and `Math.random()` to create a random delay
- Measuring time with `Date.now()`
- Storing results in an array and calculating the best and average values

## Ideas for improvement

- Show a "Too early!" message if the player clicks during the red phase
- Reset the attempt counter display when a new game starts
- Save the best score in the browser using `localStorage`
- Improve the design for mobile screens

## Author
Sanjay G - BTech AI and Data Science student, Panimalar Engineering College, Chennai
GitHub: _https://github.com/sanjay-7070_
