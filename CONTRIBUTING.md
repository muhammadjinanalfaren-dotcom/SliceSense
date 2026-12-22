# Contributing

Thanks for taking an interest in SliceSense.

## Ways to contribute

- Report a reproducible bug or confusing interaction.
- Suggest a fraction concept or lesson improvement.
- Improve accessibility, mobile usability, or performance.
- Improve documentation or clarify an explanation.
- Submit a focused code change.

## Before opening a pull request

1. Describe the problem or learning improvement.
2. Keep changes focused and explain why they help.
3. Test the affected flow in a modern browser.
4. Check both a narrow/mobile layout and a wider layout.
5. Check the browser console for errors.
6. Update documentation when behavior or project structure changes.

## Running locally

From the repository root, run:

```bash
python3 -m http.server 3000
```

Then open http://localhost:3000. The app loads Three.js and fonts from public CDNs, so those resources need an internet connection.

## Reporting an issue

Include the browser and device, steps to reproduce the problem, what you expected, and what happened instead. Screenshots or a short recording can help explain visual issues.
