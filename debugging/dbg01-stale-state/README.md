# Debug task 01 — Click counter (stale state)

## Your task

Fix the bug in this React app. The app is a click counter with three buttons: Add 1, Add 3, and Reset.

## How to run

Run these from the `exceller-prep` folder. Do `npm install` there once first.

```bash
npm test -w debugging/dbg01-stale-state      # run the tests (some fail now)
npm run dev -w debugging/dbg01-stale-state   # open the app in a browser
```

## Steps to reproduce

1. Open the app. The count shows 0.
2. Click **Add 3** one time.

## Expected behavior

The count shows 3. Each click on **Add 3** adds 3.

## Actual behavior

The count shows 1. Each click on **Add 3** adds only 1.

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
