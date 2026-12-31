# Feature task 04 — Signup form with validation

## Your task

The starter app has a working signup form. It sends the values to `onSubmit` without any checks. Add validation.

## How to run

From the `exceller-prep` folder, after `npm install`:

```bash
npm test -w features/feat04-form-validation      # run the tests (some fail now)
npm run dev -w features/feat04-form-validation   # open the app in a browser
```

## Acceptance criteria

Keep the existing labels (Name, Email, Password, Confirm password) and the submit button (Create account).

1. **Name is required**: if the name is empty after removing spaces, show the error text `Name is required`.
2. **Email must be valid**: the email is required and must look like `name@site.com` (one `@`, text before it, and a dot with text after it). Show `Enter a valid email` when it is not valid.
3. **Password length**: the password needs at least 8 characters. Show `Password must be at least 8 characters`.
4. **Password match**: the confirm password must equal the password. Show `Passwords do not match`.
5. **Block submit**: when there is any error, do not call `onSubmit`. Show all errors at the same time.
6. **Valid submit**: when there is no error, call `onSubmit` one time with `{ name, email, password }`. Trim spaces from `name` and `email`.
7. **Clear errors**: after a failed submit, if the user fixes the form and submits again, the old errors disappear.

Show each error text as the full text of one element (for example a `<p>`).

## Locked files (read-only — do not edit)

- `src/App.test.jsx`
- `src/setupTests.js`
- `vite.config.js`
- `package.json`
- `index.html`
- `src/main.jsx`

You can edit `src/App.jsx`. Keep the `onSubmit` prop with its default value: the tests pass their own `onSubmit` function.

## Rules

- Time limit: 20 minutes.
- Each acceptance criterion has its own tests, so partial work gets partial marks.
- If you use an AI assistant, ask for a plan and for edge cases to check. Do not ask it to write the feature for you.
- The tests check the criteria above. Make them pass without editing the test files.
