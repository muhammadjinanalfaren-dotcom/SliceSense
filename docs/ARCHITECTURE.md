# Architecture

## Current implementation

SliceSense is currently delivered as a static, single-page web app. The application UI, styles, lesson data, Three.js scene, and interaction logic live in the root `index.html`.

There is no build step, package manager, backend, or account system in this version.

## Runtime dependencies

- Three.js r128 for the 3D scene.
- Google Fonts for Barlow Condensed and Quicksand.

These resources load from public CDNs, so an internet connection is needed for them. The app itself is served as static HTML.

## Main areas inside index.html

- **Document and styles:** layout, responsive rules, theme, controls, and reduced-motion styling.
- **Lesson data:** lesson definitions, examples, answer choices, and follow-up questions.
- **Three.js scene:** renderer, camera, lights, model geometry, materials, animation, and pointer interaction.
- **View rendering:** lesson, Slice Lab, and notebook screens.
- **Progress storage:** reads and writes lesson results using browser `localStorage`.

## Data flow

1. A learner selects a lesson or opens Slice Lab.
2. The app updates the fraction state for the pink and blue models.
3. The 3D scene reads that state and updates the visual representation.
4. Lesson responses are evaluated against lesson data.
5. The latest lesson result is saved locally in the browser.

## Why it is a single file

The current project is easy to run and share: opening it through a local static web server is enough. If the app grows, lesson data, styles, and rendering code could be split into separate files without changing the learning flow.
