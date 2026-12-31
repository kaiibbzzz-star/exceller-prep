# React feature practice

4 Vite + React projects. Each project has a working starter app and a feature task with acceptance criteria. Each criterion has its own tests, so partial work earns partial marks.

## Setup (once)

From the `exceller-prep` folder:

```bash
npm install
```

This installs the packages for all debugging and feature projects. It needs internet access the first time.

## The 4 tasks

| Folder | Feature | Time |
|---|---|---|
| `feat01-carousel` | Image carousel: prev/next, wrap around, 3-second autoplay, pause on hover | 20 min |
| `feat02-search-filter` | Product search box and category filter, with a result count | 20 min |
| `feat03-paginated-list` | City list with pages of 5, Previous/Next, page indicator | 20 min |
| `feat04-form-validation` | Signup form validation with exact error texts | 20 min |

Each folder has a `README.md` with the task and the acceptance criteria. Read that `README.md` first.

## Run one project

```bash
# run the tests (use the project folder name)
npm test -w features/feat01-carousel

# open the app in a browser
npm run dev -w features/feat01-carousel
```

## How each task is graded

- The test files are locked. Do not edit them, `setupTests.js`, `vite.config.js`, `package.json`, or the data files.
- The criteria in the README are exact. Use the same labels, texts, and element types.
- Work on one criterion at a time and run the tests after each step.

## Reference answers

The fixed files are in `_solutions/<project>/`. Look only after you try.

To test a fix: copy the file from `_solutions/<project>/` into `<project>/src/`, run `npm test`, then copy your own version back if you want to try again.

## Using an AI assistant

Ask for a plan, the files to change, and edge cases. Do not ask it to write the feature. Write the code yourself and check each criterion.
