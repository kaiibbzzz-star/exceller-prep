# Prompt task 06 — Is the order delivered?

## Scenario

You get a short order update or a tracking message. Decide if the message says the order was delivered to the customer.

## Fields to extract

- YES if the message confirms delivery.
- NO in every other case.

## Output format (exact)

Print ONE word in capital letters:

```
YES
```

or

```
NO
```

Rules:

- Answer `YES` only when the message says the package reached the customer or the destination: for example "delivered", "handed over to the customer", "reached the buyer", "left at the front door", "delivered to reception".
- Answer `NO` for every other status: on the way, out for delivery, packed, waiting for pickup, failed delivery attempt, returned to the warehouse, cancelled, or "will arrive".
- Print only the word. No full stop, no explanation, no markdown.

## Sample cases

### Sample 1

INPUT:
```
Your package was delivered today at 4 PM.
```

EXPECTED OUTPUT:
```
YES
```

### Sample 2

INPUT:
```
Your order is on the way and will arrive in 3 days.
```

EXPECTED OUTPUT:
```
NO
```

### Sample 3

INPUT:
```
Thanks for your payment. We will ship soon.
```

EXPECTED OUTPUT:
```
NO
```

## Hidden cases

There are 10 hidden cases in `../cases/task06.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task06.md`. Use `{{input}}` for the message.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 6 --samples
python3 run_eval.py 6
```
