# Feature task 02 — Product catalogue with search and filter

## Your task

The starter app shows a product list. Add a search box and a category filter.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w features/feat02-search-filter      # run the tests (some fail now)
npm run dev -w features/feat02-search-filter   # open the app in a browser
```

## Acceptance criteria

1. **Search box**: an `<input>` labelled "Search products" (use `<label htmlFor="search">Search products</label>`). The list shows only products whose name contains the search text, in any letter case. An empty search box shows all products.
2. **Category filter**: a `<select>` labelled "Category" (use `<label htmlFor="category">Category</label>`) with these option values: `All`, `Electronics`, `Stationery`, `Home`. `All` shows every category.
3. **Combined filters**: when both are set, a product shows only when it matches the search text AND the category.
4. **Result count**: always show the text `Showing N of 7 products` in one element, where N is the number of visible products.
5. **No results**: when N is 0, show the text `No products match your filters.` and render no list items.

Keep each visible product as one `<li>` inside a `<ul>`, with the product name in its own element (the starter does this already).

## Locked files (read-only — do not edit)

- `src/App.test.jsx`
- `src/products.js`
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
