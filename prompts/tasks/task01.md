# Prompt task 01 — Invoice total

## Scenario

You get the text of an invoice or a receipt. It can be messy. It has line items, maybe a subtotal, tax, a discount, and a final total.

## Fields to extract

- The final amount the customer must pay.
- The currency.

## Output format (exact)

Print two parts on ONE line:

```
TOTAL: <amount> <CURRENCY>
```

Rules:

- `<amount>` has 2 decimals, no thousands separators, and no currency symbol. Example: `5310.00`.
- `<CURRENCY>` is the 3-letter code in capital letters: `₹` → `INR`, `$` → `USD`, `€` → `EUR`, `£` → `GBP`. If the text uses a code like `USD`, use it as written.
- Use the final amount: the "grand total", "total payable", "amount due", "total charged", or "total". Do not use a subtotal, a single line item, tax alone, a discount, an amount paid, or change.

## Sample cases

### Sample 1

INPUT:
```
Invoice INV-1023
Subtotal: ₹4,500.00
GST (18%): ₹810.00
Total payable: ₹5,310.00
```

EXPECTED OUTPUT:
```
TOTAL: 5310.00 INR
```

### Sample 2

INPUT:
```
Order summary — Items $120.50, shipping $10.00. Grand total: $130.50. Paid: $130.50.
```

EXPECTED OUTPUT:
```
TOTAL: 130.50 USD
```

### Sample 3

INPUT:
```
Bill: 2 chairs at €45.00 each = €90.00. Discount €10.00. Amount due: €80.00
```

EXPECTED OUTPUT:
```
TOTAL: 80.00 EUR
```

## Hidden cases

There are 10 hidden cases in `../cases/task01.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task01.md`. Use `{{input}}` for the invoice text.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 1 --samples
python3 run_eval.py 1
```
