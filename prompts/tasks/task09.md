# Prompt task 09 — Shipping address

## Scenario

You get a message with one shipping or billing address. The address has a label at the start, then the street, the city, and a postal code at the end.

## Fields to extract

- Street
- City
- Postal code (PIN)

## Output format (exact)

Print three lines:

```
STREET: <street>
CITY: <city>
PIN: <postal code>
```

Rules:

- Remove the label or lead-in at the start: `Ship to:`, `Shipping:`, `Delivery address:`, `Delivery address —`, `Delivery:`, `Deliver to`, `Send it to`, `Address:`, `Address —`, `Billing address:`.
- Remove the final full stop of the sentence, if there is one.
- `CITY` is the single word just before the postal code. Keep it as written.
- `PIN` is the postal code. Use capital letters and remove all spaces: `SW1A 1AA` → `SW1A1AA`, `560 025` → `560025`.
- `STREET` is everything between the label and the city. Remove spaces and commas at the start and at the end of the street. Keep the commas inside the street as written. Example: `Flat 3B, Lake View Apartments, Pune 411001` → street `Flat 3B, Lake View Apartments`, city `Pune`.

## Sample cases

### Sample 1

INPUT:
```
Ship to: 42 MG Road, Bengaluru 560001
```

EXPECTED OUTPUT:
```
STREET: 42 MG Road
CITY: Bengaluru
PIN: 560001
```

### Sample 2

INPUT:
```
Delivery address — Flat 3B, Lake View Apartments, Pune 411001
```

EXPECTED OUTPUT:
```
STREET: Flat 3B, Lake View Apartments
CITY: Pune
PIN: 411001
```

### Sample 3

INPUT:
```
Billing address: 18 Park Street, Kolkata 700016
```

EXPECTED OUTPUT:
```
STREET: 18 Park Street
CITY: Kolkata
PIN: 700016
```

## Hidden cases

There are 10 hidden cases in `../cases/task09.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task09.md`. Use `{{input}}` for the message.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 9 --samples
python3 run_eval.py 9
```
