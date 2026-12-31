# Prompt task 02 — Meeting date and start time

## Scenario

You get a short message about a meeting. It can also mention a deadline, another date, or the end time. You must extract the date of the meeting and its start time.

## Fields to extract

- The date of the meeting.
- The start time of the meeting.

## Output format (exact)

Print two lines:

```
DATE: <YYYY-MM-DD>
TIME: <HH:MM>
```

Rules:

- `DATE` is the meeting date in year-month-day order, with 4-digit year, 2-digit month, 2-digit day. Example: `2027-01-14`.
- `TIME` is the start time in 24-hour form, 2-digit hour and 2-digit minute. No AM or PM. Example: `2:30 PM` → `14:30`, `9:05 am` → `09:05`, `12:00 AM` → `00:00`, `12:30 PM` → `12:30`.
- Dates written with slashes or dashes are day/month/year: `03/02/2027` is 3 February 2027.
- If the text has a range of times, use the first time (the start time).
- If the meeting was moved, use the new date and the new time.
- If the text mentions a deadline or another event date, use the date of the meeting or call, not the deadline.

## Sample cases

### Sample 1

INPUT:
```
Let's meet on 14 January 2027 at 2:30 PM to review the design.
```

EXPECTED OUTPUT:
```
DATE: 2027-01-14
TIME: 14:30
```

### Sample 2

INPUT:
```
Interview scheduled: 03/02/2027, 10:00–11:00 AM.
```

EXPECTED OUTPUT:
```
DATE: 2027-02-03
TIME: 10:00
```

### Sample 3

INPUT:
```
Team sync on Jan 5, 2027 at 9:05 am in Room 2.
```

EXPECTED OUTPUT:
```
DATE: 2027-01-05
TIME: 09:05
```

## Hidden cases

There are 10 hidden cases in `../cases/task02.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task02.md`. Use `{{input}}` for the message text.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 2 --samples
python3 run_eval.py 2
```
