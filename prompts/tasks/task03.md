# Prompt task 03 — Email addresses

## Scenario

You get a short text, for example an email footer or a chat message. It can have zero, one, or more email addresses. Some addresses repeat with different letter case.

## Fields to extract

- Every email address in the text.

## Output format (exact)

Print one email address per line:

```
<address>
<address>
```

Rules:

- Use small (lowercase) letters for the whole address.
- One address per line. No commas, no extra text, no numbering.
- Keep the order of first appearance in the text.
- Remove duplicates: if the same address appears again (in any letter case), print it only once, at its first position.
- Include every real email address, even one that follows words like "do not send to".
- A web address like `www.example.com` is not an email address.
- If there is no email address, print only `NONE`.

## Sample cases

### Sample 1

INPUT:
```
Contact asha.rao@example.com or billing@shop.in for help.
```

EXPECTED OUTPUT:
```
asha.rao@example.com
billing@shop.in
```

### Sample 2

INPUT:
```
CC: Ravi@Example.ORG; ravi@example.org (same person).
```

EXPECTED OUTPUT:
```
ravi@example.org
```

### Sample 3

INPUT:
```
No email here.
```

EXPECTED OUTPUT:
```
NONE
```

## Hidden cases

There are 10 hidden cases in `../cases/task03.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task03.md`. Use `{{input}}` for the text.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 3 --samples
python3 run_eval.py 3
```
