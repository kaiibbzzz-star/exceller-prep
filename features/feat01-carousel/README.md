# Feature task 01 — Image carousel

## Your task

The starter app shows the first slide of a 3-slide image carousel. The buttons do nothing and there is no autoplay. Build the carousel.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w features/feat01-carousel      # run the tests (some fail now)
npm run dev -w features/feat01-carousel   # open the app in a browser
```

## Acceptance criteria

1. **Slide display**: the carousel shows one slide at a time. A slide is an `<img>` with `alt` equal to the slide `alt` from `src/slides.js`. The caption (`figcaption`) shows the slide `title`.
2. **Next and Previous**: the button with `aria-label="Next slide"` shows the next slide. The button with `aria-label="Previous slide"` shows the previous slide.
3. **Wrap around**: Next on the last slide shows the first slide. Previous on the first slide shows the last slide.
4. **Autoplay**: the carousel moves to the next slide every 3000 milliseconds.
5. **Pause on hover**: autoplay stops while the mouse is over the carousel element (`data-testid="carousel"`). It starts again when the mouse leaves.

Keep the existing buttons, labels, and the `data-testid="carousel"` element. The slide counter text is already in the starter and can stay.

## Locked files (read-only — do not edit)

- `src/App.test.jsx`
- `src/slides.js`
- `src/setupTests.js`
- `vite.config.js`
- `package.json`
- `index.html`
- `src/main.jsx`

You can edit `src/App.jsx`. You may add new component files under `src/`.

## Rules

- Time limit: 20 minutes.
- Each acceptance criterion has its own tests, so partial work gets partial marks.
- If you use an AI assistant, ask for a plan and for edge cases to check. Do not ask it to write the feature for you.
- The tests check the criteria above. Make them pass without editing the test files.
