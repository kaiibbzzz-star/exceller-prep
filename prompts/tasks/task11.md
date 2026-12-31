# Prompt task 11 — All dates in one format

## Scenario

You get a short text with dates in different formats. Some dates repeat in another format. The text can also have numbers that are not dates.

## Fields to extract

- Every date in the text.

## Output format (exact)

Print one date per line in year-month-day form:

```
2027-01-14
2027-01-20
```

Rules:

- Format: 4-digit year, 2-digit month, 2-digit day, separated by hyphens. Example: `2027-01-14`.
- Dates written with slashes or dashes are day/month/year: `20/01/2027` → `2027-01-20`, `12-01-2027` → `2027-01-12`.
- A date written with a 4-digit year first (like `2027-04-18`) is already year-month-day.
- Month names and short month names: January/Jan, February/Feb, March/Mar, April/Apr, May, June/Jun, July/Jul, August/Aug, September/Sep, October/Oct, November/Nov, December/Dec.
- Keep the order of first appearance.
- Remove duplicates: if the same date appears again in another format, print it only once.
- Numbers that are not dates (counts, prices, times) are not dates.
- If there is no date, print only `NONE`.

## Sample cases

### Sample 1

INPUT:
```
The launch is on 14 January 2027 and the review on 20/01/2027.
```

EXPECTED OUTPUT:
```
2027-01-14
2027-01-20
```

### Sample 2

INPUT:
```
Deadline: Jan 5, 2027. Extended to 12-01-2027.
```

EXPECTED OUTPUT:
```
2027-01-05
2027-01-12
```

### Sample 3

INPUT:
```
No dates here.
```

EXPECTED OUTPUT:
```
NONE
```

## Hidden cases

There are 10 hidden cases in `../cases/task11.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task11.md`. Use `{{input}}` for the text.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 11 --samples
python3 run_eval.py 11
```
