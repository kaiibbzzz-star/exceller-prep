# React debugging practice

6 small Vite + React projects. Each project has one realistic bug. The tests fail before the fix and pass after the fix.

## Setup (once)

From the `exceller-prep` folder:

```bash
npm install
```

This installs the packages for all debugging and feature projects. It needs internet access the first time.

## The 6 tasks

| Folder | Topic | Time |
|---|---|---|
| `dbg01-stale-state` | State does not add up after several updates | 15 min |
| `dbg02-dependency-array` | Profile does not update when I pick another member | 15 min |
| `dbg03-missing-key` | List rows show the text of the wrong item | 15 min |
| `dbg04-mutated-state` | Checkbox does not change the list | 15 min |
| `dbg05-conditional-render` | Page crashes before the data arrives | 15 min |
| `dbg06-async-race` | Slow old search results replace new results | 15 min |

Each folder has a `README.md` with the task, the steps to reproduce, and the locked files. Read that `README.md` first.

## Run one project

```bash
# run the tests (use the project folder name)
npm test -w debugging/dbg01-stale-state

# open the app in a browser
npm run dev -w debugging/dbg01-stale-state
```

`npm test` runs the tests one time and exits. Exit code 1 means at least one test failed.

## How each task is graded

- The test files are locked. Do not edit them, `setupTests.js`, `vite.config.js`, or `package.json`.
- Every test checks one part of the expected behaviour. Partial fixes get partial marks.
- Some projects have harmless extra issues (a stale footer, a TODO, an unused helper). They are not the bug. Do not spend time on them.

## Reference fixes

The fixed files are in `_solutions/<project>/`. Look only after you try.

To test a fix: copy the file from `_solutions/<project>/` into `<project>/src/`, run `npm test`, then copy your own version back if you want to try again.

## Using an AI assistant

Ask for the cause, the files to inspect, and edge cases. Do not ask it to write the fix. Write the fix yourself and explain it in one sentence.
