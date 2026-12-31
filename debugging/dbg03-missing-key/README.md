# Debug task 03 — Shopping list (list rows show the wrong text)

## Your task

Fix the bug in this React app. The app shows a shopping list. Each row has an editable name and a Remove button.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w debugging/dbg03-missing-key      # run the tests (some fail now)
npm run dev -w debugging/dbg03-missing-key   # open the app in a browser
```

## Steps to reproduce

1. Open the app. The list shows Apple, Banana, Cherry.
2. Click **Remove** on the Apple row.

## Expected behavior

The list shows two rows: Banana and Cherry.

## Actual behavior

The list shows two rows, but the input texts are Apple and Banana. One row keeps the text of the deleted item.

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
