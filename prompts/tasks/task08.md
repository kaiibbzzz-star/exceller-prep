# Prompt task 08 — Action items with owners

## Scenario

You get the notes from a meeting or a chat. Some sentences give a task to a named person. Other sentences talk about plans with no named owner, or contain no task.

## Fields to extract

- Each action item: the owner and the task.

## Output format (exact)

Print one line per action item, in the order of the text:

```
- <owner>: <task>
```

Rules:

- Start each line with a hyphen and one space.
- `<owner>` is the first name of the named person, in small (lowercase) letters. Example: `Asha Rao will send...` → `asha`.
- `<task>` is the text after the owner's name and the linking word, with the final full stop removed and extra spaces removed. Keep the words and their order as written.
- Linking forms to recognise: `Name will <task>`, `Name to <task>`, `Name — <task>`, and numbered or bulleted list items with the same forms.
- Only a named person can be an owner. Sentences where the doer is `I`, `we`, `the team`, or another group are not action items.
- Do not merge two action items on one line. If the same person has two tasks, print two lines.
- If there is no action item, print only `NONE`.

## Sample cases

### Sample 1

INPUT:
```
Asha will send the report by Friday. Ravi will call the client on Monday.
```

EXPECTED OUTPUT:
```
- asha: send the report by Friday
- ravi: call the client on Monday
```

### Sample 2

INPUT:
```
Action items:
- Meera to fix the login bug
- Karthik to update the docs
```

EXPECTED OUTPUT:
```
- meera: fix the login bug
- karthik: update the docs
```

### Sample 3

INPUT:
```
No action items from this call.
```

EXPECTED OUTPUT:
```
NONE
```

## Hidden cases

There are 10 hidden cases in `../cases/task08.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task08.md`. Use `{{input}}` for the notes.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 8 --samples
python3 run_eval.py 8
```
