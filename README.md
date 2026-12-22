# SliceSense

**An interactive 3D fraction learning lab.**

SliceSense helps learners build a stronger visual understanding of fractions by making a prediction, explaining the reasoning, and then comparing the result with an interactive model.

## Explore

- **Three guided lessons:** compare fractions with the same numerator, identify equivalent fractions, and compare fractional amounts when the wholes are different sizes.
- **Interactive 3D models:** explore the fraction models as a rocket, chocolate bar, juice tank, or pizza.
- **Slice Lab:** adjust the whole size, number of equal parts, and shaded parts to experiment with your own comparisons.
- **Notebook:** review the latest lesson results saved in the current browser.

## Run locally

The project is a static web app. You do not need a build step.

1. Clone this repository.
2. Open a terminal in the project folder.
3. Start a local web server:

```bash
python3 -m http.server 3000
```

4. Visit [http://localhost:3000](http://localhost:3000).

The app loads **Three.js** and the **Quicksand** and **Barlow Condensed** fonts from public CDNs, so an internet connection is needed for those resources.

## Deploy

The repository can be deployed as a static site. For GitHub Pages, select the `main` branch and the repository root as the publishing source in the repository's Pages settings.

## Privacy and storage

Lesson results are stored in the browser's local storage on the device being used. There is no account system or server-side progress sync in this version.

## Built with

- HTML, CSS, and JavaScript
- [Three.js](https://threejs.org/) for interactive 3D rendering
- Google Fonts: Quicksand and Barlow Condensed

## Project note

SliceSense is an educational project focused on making fraction concepts easier to explore through prediction, explanation, and visual experimentation.
