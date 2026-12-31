# Prompt task 10 — Support ticket priority and category

## Scenario

You get a support ticket from a customer. You must give it a priority and a category.

## Fields to extract

- Priority
- Category

## Output format (exact)

Print two lines with capital letters:

```
PRIORITY: <LOW|MEDIUM|HIGH|URGENT>
CATEGORY: <BILLING|TECHNICAL|ACCOUNT|OTHER>
```

Rules for `PRIORITY`:

- `URGENT`: a service is down for many or all users, a payment gateway is down and no customer can pay, a security problem, or data loss.
- `HIGH`: the customer is blocked (cannot log in, account is locked, or cannot do their work at all), or money was taken wrongly (double charge, failed payment).
- `MEDIUM`: a bug or billing error that does not stop all work (there is a workaround), one wrong invoice, or a request to cancel or get a refund.
- `LOW`: a question, a price check, feedback, a feature request, or a thank-you message.

Rules for `CATEGORY`:

- `BILLING`: charges, payments, refunds, invoices, subscriptions, and prices.
- `ACCOUNT`: login, password, profile, signup, and account lock.
- `TECHNICAL`: errors, crashes, bugs, slow performance, exports that fail, and services that are down.
- `OTHER`: feedback, feature requests, thank-you messages, and anything that fits no other category.

Choose the priority from the impact and the category from the topic. A ticket has one of each.

## Sample cases

### Sample 1

INPUT:
```
I was charged twice for my subscription. Please refund the extra payment.
```

EXPECTED OUTPUT:
```
PRIORITY: HIGH
CATEGORY: BILLING
```

### Sample 2

INPUT:
```
The app crashes every time I open the reports page.
```

EXPECTED OUTPUT:
```
PRIORITY: MEDIUM
CATEGORY: TECHNICAL
```

### Sample 3

INPUT:
```
Our website is down for all users. We see data loss in orders.
```

EXPECTED OUTPUT:
```
PRIORITY: URGENT
CATEGORY: TECHNICAL
```

## Hidden cases

There are 10 hidden cases in `../cases/task10.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task10.md`. Use `{{input}}` for the ticket text.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 10 --samples
python3 run_eval.py 10
```
