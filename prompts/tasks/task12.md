# Prompt task 12 — Primary phone number

## Scenario

You get a short message with contact details. It can have one or more phone numbers, or no phone number at all. Some numbers are fax numbers, order numbers, or IDs.

## Fields to extract

- The primary phone number.

## Output format (exact)

Print ONE line with digits only:

```
919845012345
```

Rules:

- Digits only. Remove `+`, spaces, dashes, brackets, and dots.
- Keep every digit in the order written, including the country code, the area code, and leading zeros.
- If the text has more than one phone number, use the first one in the text. Skip a number that is labelled as a fax number.
- Order numbers, ticket numbers, and account IDs are not phone numbers.
- If there is no phone number, print only `NONE`.

## Sample cases

### Sample 1

INPUT:
```
Call me on +91 98450 12345.
```

EXPECTED OUTPUT:
```
919845012345
```

### Sample 2

INPUT:
```
Office: (044) 2345-6789
```

EXPECTED OUTPUT:
```
04423456789
```

### Sample 3

INPUT:
```
Contact: +1 (415) 555-0132 or +1 (415) 555-0199
```

EXPECTED OUTPUT:
```
14155550132
```

## Hidden cases

There are 10 hidden cases in `../cases/task12.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task12.md`. Use `{{input}}` for the message.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 12 --samples
python3 run_eval.py 12
```
