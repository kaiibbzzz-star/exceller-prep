# Prompt task 13 — Order items as CSV lines

## Scenario

You get a short order note. It lists items with a quantity and a unit price. Prices can have currency symbols and thousands separators.

## Fields to extract

- Item name, quantity, and unit price for each item.

## Output format (exact)

Print one CSV line per item, with no header:

```
name,quantity,price
```

Rules:

- `name`: the item name in small (lowercase) letters. Remove spaces at the start and at the end, and use one space between words.
- `quantity`: a whole number.
- `price`: the unit price as a plain number with 2 decimals. Remove currency symbols, currency codes, and thousands separators. `₹2,500.00` → `2500.00`, `$12` → `12.00`.
- No spaces around the commas.
- Keep the order of the items in the text. Do not merge two lines for the same item: print one line per item entry.
- Each item entry has the form `<name> × <quantity> @ <price>`. Items are separated by semicolons.
- If the note has no items, print only `NONE`.

## Sample cases

### Sample 1

INPUT:
```
Order: Laptop × 2 @ ₹55000.00 each
```

EXPECTED OUTPUT:
```
laptop,2,55000.00
```

### Sample 2

INPUT:
```
Items: Notebook × 3 @ $4.50; Pen set × 1 @ $12.00
```

EXPECTED OUTPUT:
```
notebook,3,4.50
pen set,1,12.00
```

### Sample 3

INPUT:
```
No items in this order.
```

EXPECTED OUTPUT:
```
NONE
```

## Hidden cases

There are 10 hidden cases in `../cases/task13.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task13.md`. Use `{{input}}` for the order note.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 13 --samples
python3 run_eval.py 13
```
