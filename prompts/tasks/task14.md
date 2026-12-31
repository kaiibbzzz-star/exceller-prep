# Prompt task 14 — Event details

## Scenario

You get a short announcement of an event. It gives the event name, the place, and the ticket price or says that entry is free.

## Fields to extract

- Event name
- Venue (place and city)
- Price

## Output format (exact)

Print three lines:

```
EVENT: <event name>
VENUE: <venue>
PRICE: <amount> <CURRENCY>
```

or, when entry is free:

```
EVENT: <event name>
VENUE: <venue>
PRICE: FREE
```

Rules:

- `EVENT`: the name of the event as written, with capital letters. Remove a leading `The` or `the` before the name. Remove quotes around the name.
- `VENUE`: the place name as written, including the city and its commas. Remove the words `at`, `at the`, `in` before it, and remove the final full stop.
- `PRICE`: use 2 decimals and no thousands separators, then one space and the currency code: `₹` → `INR`, `$` → `USD`, `€` → `EUR`, `£` → `GBP`. Example: `₹1,250` → `1250.00 INR`.
- If the text says entry is free, registration is free, or no ticket is needed, print only `FREE` for the price.

## Sample cases

### Sample 1

INPUT:
```
TechFest 2027 will be held at Chennai Trade Centre. Tickets cost ₹500.
```

EXPECTED OUTPUT:
```
EVENT: TechFest 2027
VENUE: Chennai Trade Centre
PRICE: 500.00 INR
```

### Sample 2

INPUT:
```
Join the AI Summit on 12 March at Hotel Grand, Bengaluru. Entry: $25 per person.
```

EXPECTED OUTPUT:
```
EVENT: AI Summit
VENUE: Hotel Grand, Bengaluru
PRICE: 25.00 USD
```

### Sample 3

INPUT:
```
React Basics workshop at Tech Hub, Pune. Entry is free.
```

EXPECTED OUTPUT:
```
EVENT: React Basics workshop
VENUE: Tech Hub, Pune
PRICE: FREE
```

## Hidden cases

There are 10 hidden cases in `../cases/task14.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task14.md`. Use `{{input}}` for the announcement.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 14 --samples
python3 run_eval.py 14
```
