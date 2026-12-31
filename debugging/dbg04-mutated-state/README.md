# Debug task 04 — Todo list (checkbox does not update the list)

## Your task

Fix the bug in this React app. The app is a todo list. You can add a todo and mark it as done.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w debugging/dbg04-mutated-state      # run the tests (some fail now)
npm run dev -w debugging/dbg04-mutated-state   # open the app in a browser
```

## Steps to reproduce

1. Open the app. Two todos show: Read the deck and Solve one problem. The counter shows "2 left".
2. Click the checkbox next to **Read the deck**.

## Expected behavior

The row changes to "Read the deck (done)". The counter changes to "1 left".

## Actual behavior

The checkbox looks checked, but the row text does not change and the counter stays at "2 left". Adding a todo works fine.

## Locked files (read-only — do not edit)

- `src/App.test.jsx`
- `src/setupTests.js`
- `vite.config.js`
- `package.json`
- `index.html`
- `src/main.jsx`

You can edit `src/App.jsx`.

## Rules

- Time limit for this task: 15 minutes.
- If you use an AI assistant, ask it for the cause of the error, the files to inspect, and edge cases to check. Do not ask it to write the fix for you.
- The tests check the behaviour above. Make them pass without editing the test files.
