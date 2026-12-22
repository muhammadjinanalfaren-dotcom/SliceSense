# SliceSense

**An interactive fraction lab for learning by predicting, exploring, and applying.**

SliceSense helps students understand fractions through visual comparisons and hands-on experiments. Instead of only choosing an answer, learners make a prediction, explain their reasoning, explore a visual model, and try a new problem.

## What you can explore

- **Guided lessons** covering fractions with the same numerator, equivalent fractions, and fractions of differently sized wholes.
- **3D fraction models** that bring comparisons to life with familiar objects such as a rocket, chocolate bar, juice tank, and pizza.
- **Slice Lab**, where learners can adjust the whole, the number of equal parts, and the shaded amount to test their own comparisons.
- **Learning notebook** that keeps recent lesson results in the current browser.

## Getting started

SliceSense is a static web app. No build tools or package installation are required.

1. Clone or download this repository.
2. Open the project folder in a terminal.
3. Start a local web server:

   ```bash
   python3 -m http.server 3000
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

The app loads Three.js and its web fonts from public CDNs, so an internet connection is required for those resources.

## Technology

- HTML, CSS, and JavaScript
- [Three.js](https://threejs.org/) for interactive 3D visuals
- [Quicksand](https://fonts.google.com/specimen/Quicksand) and [Barlow Condensed](https://fonts.google.com/specimen/Barlow+Condensed) typography

## Data and privacy

Lesson results are stored locally in the browser using localStorage. This version does not require an account and does not sync progress to a server.

## Project focus

SliceSense is an educational project built around a simple idea: understanding fractions is easier when learners can make a prediction, see the model, and test the concept themselves.
