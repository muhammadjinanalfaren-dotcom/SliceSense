# SliceSense

**An interactive 3D fraction lab where learners predict, explain, explore, and apply.**

[**Open the live SliceSense lab →**](https://muhammadjinanalfaren-dotcom.github.io/SliceSense/)

[**Watch the 90-second demo →**](https://youtu.be/wDmTRp6Zv6w?si=ZwdoLxn1voUXTt5F)


SliceSense turns fraction comparison into a hands-on learning experience. Learners make a prediction, choose the reasoning behind it, inspect an interactive 3D model, and apply the concept to a new problem.

> **Project format:** static, single-page web app. No build step or package installation is required.

## Explore the lab

| Area | What learners do |
| --- | --- |
| **Guided lessons** | Work through three concepts: same numerator, equivalent fractions, and different-sized wholes. |
| **3D models** | Explore fraction amounts with a rocket, chocolate bar, juice tank, or pizza. |
| **Slice Lab** | Change the whole size, equal parts, and shaded parts to experiment with comparisons. |
| **Notebook** | Review the latest results for each lesson saved on the current device. |

## The learning flow

1. **Predict** which amount is larger, or decide whether they are equal.
2. **Explain** the thinking by choosing a reason.
3. **Explore** a visual example and see how the fractions compare.
4. **Apply** the idea to a new question.
5. **Reflect** on the result in the learning notebook.

## Run locally

You only need Python 3 or another static web server.

```bash
git clone https://github.com/muhammadjinanalfaren-dotcom/SliceSense.git
cd SliceSense
python3 -m http.server 3000
```

Open [http://localhost:3000](http://localhost:3000).

Three.js and the app's fonts are loaded from public CDNs, so an internet connection is needed for those resources.

## Technology

- **HTML, CSS, and JavaScript** — application structure, styling, and interactions.
- **Three.js r128** — interactive 3D scene and fraction models.
- **Quicksand** and **Barlow Condensed** — interface typography.

## Documentation

- [Feature guide](docs/FEATURES.md) — lessons, models, Slice Lab, and notebook.
- [Learning methodology](docs/METHODOLOGY.md) — concepts and learning sequence.
- [Architecture](docs/ARCHITECTURE.md) — implementation and data flow.
- [Contributing](CONTRIBUTING.md) — how to report issues and propose changes.
- [Changelog](CHANGELOG.md) — notable repository updates.

## Data and privacy

SliceSense does not require an account. The latest lesson results are stored in the browser's local storage on the current device. This version does not send learning progress to a server or sync it between devices.

## Current scope

The current implementation is intentionally lightweight and contained in `index.html`. The lesson content, styling, 3D scene, and interaction logic are all part of that page. The documentation describes the behavior implemented in the current version.

---

Built as an interactive way to make fraction reasoning visible.
