# Prompt task 04 — Contact details as JSON

## Scenario

You get the end of an email or a chat message with a person's contact details. The name, email, and phone number can be on different lines or on the same line with separators.

## Fields to extract

- Name of the person.
- Email address.
- Phone number.

## Output format (exact)

Print ONE line with a JSON object. No spaces. Double quotes around every key and value. Keys in this order:

```
{"name":"<name>","email":"<email>","phone":"<digits>"}
```

Rules:

- `name`: the person's name with its capital letters as written. Remove greetings and lead-in words such as `Thanks,`, `Best,`, `Regards,`, `From the desk of`, `Sent by:`. Remove brackets and the text inside them. Remove labels like `Name:`.
- `email`: the email address in small (lowercase) letters only.
- `phone`: digits only. Remove `+`, spaces, dashes, dots, and brackets. Keep every digit in the order written, including the country code, the area code, and leading zeros.
- No markdown, no code fence, no explanation. Only the JSON line.

## Sample cases

### Sample 1

INPUT:
```
Thanks,
Asha Rao
Asha.Rao@Example.com
+91 98450 12345
```

EXPECTED OUTPUT:
```
{"name":"Asha Rao","email":"asha.rao@example.com","phone":"919845012345"}
```

### Sample 2

INPUT:
```
Ravi Kumar | ravi.k@mail.in | 044-2345-6789
```

EXPECTED OUTPUT:
```
{"name":"Ravi Kumar","email":"ravi.k@mail.in","phone":"04423456789"}
```

### Sample 3

INPUT:
```
Regards, Meera (meera@qa.org, +44 7700 900123)
```

EXPECTED OUTPUT:
```
{"name":"Meera","email":"meera@qa.org","phone":"447700900123"}
```

## Hidden cases

There are 10 hidden cases in `../cases/task04.json`. Do not read them before you write your prompt.

## Your answer

Write your prompt in `answers/task04.md`. Use `{{input}}` for the text.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
python3 run_eval.py 4 --samples
python3 run_eval.py 4
```
