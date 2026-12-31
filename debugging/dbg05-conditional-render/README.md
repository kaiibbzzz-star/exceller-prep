# Debug task 05 — Account page (white screen on first render)

## Your task

Fix the bug in this React app. The app shows an account page. The profile data arrives after a short delay.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w debugging/dbg05-conditional-render      # run the tests (some fail now)
npm run dev -w debugging/dbg05-conditional-render   # open the app in a browser
```

## Steps to reproduce

1. Open the app.

## Expected behavior

The page shows the heading "Account" and a loading message. A moment later it shows the name and the plan.

## Actual behavior

The app crashes on the first render. The browser console shows a TypeError: cannot read properties of null (reading 'name').

## Locked files (read-only — do not edit)

- `src/App.test.jsx`
- `src/api.js`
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
