# Prompt task 05 — Skills list

## Scenario

You get a short profile text or a resume line. It lists technical skills and tools, and maybe some soft skills or interests.

## Fields to extract

- The technical skills and tools.

## Output format (exact)

Print ONE line with the skills in small letters, separated by a comma and one space:

```
skill one, skill two, skill three
```

Rules:

- Lowercase every skill.
- Keep the order of first appearance in the text.
- Remove duplicates. If the same skill repeats (alone or inside a longer phrase), print it only once, at its first position.
- Keep the spelling used in the text, in lowercase. Example: `Node.js` → `node.js`, `VS Code` → `vs code`, `REST APIs` → `rest apis`.
- Do not include soft skills or interests such as team player, communication, chess, cricket, or music.
- If there is no technical skill or tool, print only `NONE`.

## Sample cases

### Sample 1

INPUT:
```
Skills: React, Node.js, and SQL.
```

EXPECTED OUTPUT:
```
react, node.js, sql
```

### Sample 2

INPUT:
```
I work with Python and python for data tasks.
```

EXPECTED OUTPUT:
```
python
```

### Sample 3

INPUT:
```
Knows HTML, CSS and JavaScript.
```

EXPECTED OUTPUT:
```
html, css, javascript
```

## Hidden cases

There are 10 hidden cases in `../cases/task05.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task05.md`. Use `{{input}}` for the text.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 5 --samples
python3 run_eval.py 5
```
