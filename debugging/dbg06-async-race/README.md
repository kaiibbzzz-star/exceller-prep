# Debug task 06 — Product search (slow old results win)

## Your task

Fix the bug in this React app. The app has a search box. Each typed query starts a new search. The search can take time, and two searches can overlap.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w debugging/dbg06-async-race      # run the tests (some fail now)
npm run dev -w debugging/dbg06-async-race   # open the app in a browser
```

## Steps to reproduce

This bug is a race. It is hard to see with the local data because every search finishes at the same speed. The tests use a controlled search function so they can finish the requests in any order.

1. Type `la`. The search for `la` starts.
2. Type `laptop` before the first search finishes. The search for `laptop` starts.
3. Suppose the `laptop` search finishes first, then the slow `la` search finishes last.

## Expected behavior

The list shows the results for `laptop`. Results from an old query are never shown.

## Actual behavior

When the slow `la` search finishes last, its results replace the newer results.

## Locked files (read-only — do not edit)

- `src/App.test.jsx`
- `src/api.js`
- `src/setupTests.js`
- `vite.config.js`
- `package.json`
- `index.html`
- `src/main.jsx`

You can edit `src/App.jsx`. Do not change the `search` prop or its meaning; the tests pass their own `search` function.

## Rules

- Time limit for this task: 15 minutes.
- If you use an AI assistant, ask it for the cause of the error, the files to inspect, and edge cases to check. Do not ask it to write the fix for you.
- The tests check the behaviour above. Make them pass without editing the test files.
