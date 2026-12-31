# Prompt task 07 — All money amounts

## Scenario

You get a short text with prices, fees, totals, or refunds. It can have zero, one, or many money amounts in different currencies.

## Fields to extract

- Every money amount in the text.

## Output format (exact)

Print one amount per line as a plain number with 2 decimals:

```
12.50
2.00
```

Rules:

- No currency symbol, no currency code, no thousands separators. `$1,234.56` → `1234.56`.
- Always 2 decimals: `$12.5` → `12.50`, `$2` → `2.00`, `$0` → `0.00`.
- Keep the order of first appearance in the text.
- Remove duplicates by value: if the same number appears again (in the same or in another currency, or written with a different symbol), print it only once.
- Only amounts with a currency sign or currency word count: `₹`, `$`, `€`, `£`, `Rs.`, `USD`, `INR`, `EUR`, `GBP`. Plain numbers with no currency do not count.
- If there is no money amount, print only `NONE`.

## Sample cases

### Sample 1

INPUT:
```
Laptop ₹45,999.00 and mouse ₹499.50
```

EXPECTED OUTPUT:
```
45999.00
499.50
```

### Sample 2

INPUT:
```
Total: $12.5. Shipping: $2.
```

EXPECTED OUTPUT:
```
12.50
2.00
```

### Sample 3

INPUT:
```
Discount €10 on every €100 order.
```

EXPECTED OUTPUT:
```
10.00
100.00
```

## Hidden cases

There are 10 hidden cases in `../cases/task07.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task07.md`. Use `{{input}}` for the text.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 7 --samples
python3 run_eval.py 7
```
