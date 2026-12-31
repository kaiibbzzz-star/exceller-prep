# Feature task 03 — City list with pages

## Your task

The starter app shows all 12 cities in one long list. Add pages of 5 cities each.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w features/feat03-paginated-list      # run the tests (some fail now)
npm run dev -w features/feat03-paginated-list   # open the app in a browser
```

## Acceptance criteria

1. **Page size**: the list shows 5 cities per page, in the same order as `src/items.js`. The last page shows the remaining cities (2 cities).
2. **Controls**: two buttons with the text `Previous` and `Next` move one page back or forward.
3. **Disabled at the edges**: `Previous` is disabled on page 1. `Next` is disabled on the last page.
4. **Page indicator**: one element shows the text `Page X of 3`, where X is the current page.
5. **List items**: each visible city is one `<li>` with only the city name as its text, inside a `<ul>`.

## Locked files (read-only — do not edit)

- `src/App.test.jsx`
- `src/items.js`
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
