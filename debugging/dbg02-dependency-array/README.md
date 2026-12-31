# Debug task 02 — Team directory (component does not update)

## Your task

Fix the bug in this React app. The app shows a team directory. You can click a name and see that member's profile.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w debugging/dbg02-dependency-array      # run the tests (some fail now)
npm run dev -w debugging/dbg02-dependency-array   # open the app in a browser
```

## Steps to reproduce

1. Open the app. After a moment the profile shows **Asha**, Frontend Developer.
2. Click **Ravi** in the team list.

## Expected behavior

The profile changes to **Ravi**, Backend Developer. The clicked button shows as pressed.

## Actual behavior

The pressed button changes to Ravi, but the profile still shows Asha.

## Locked files (read-only — do not edit)

- `src/App.test.jsx`
- `src/users.js`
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
