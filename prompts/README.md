# Prompt engineering practice

15 extraction tasks in the same style as the Capgemini prompt stage: you write a prompt, and the prompt must pull fields out of text in an exact output format. The model output is compared to an expected answer with an exact match.

## Folder layout

- `tasks/taskNN.md` — the task: scenario, fields, output rules, and 3 sample cases with expected outputs.
- `cases/taskNN.json` — the machine-readable cases: 3 samples and 10 hidden cases. Treat the hidden cases as hidden: do not read them before you write your prompt.
- `answers/taskNN.md` — YOUR prompt for that task. This folder starts empty.
- `run_eval.py` — checks your prompt against the cases and shows a diff for each wrong answer.

## How to write your prompt

- Write the prompt in `answers/taskNN.md` as if you were typing it into an AI chat.
- Write `{{input}}` where the case text must go. The runner replaces `{{input}}` with the case text.
- If your prompt has no `{{input}}`, the runner adds the case text after your prompt under `INPUT:`.
- State the exact output format: line labels, letter case, number of decimals, separators, and the line to print when there is nothing to extract.
- Do not add a system prompt or extra messages. Your whole file is sent as one user message.

## How answers are compared

Both texts are normalized the same way before the comparison:

- Windows line endings become normal new lines.
- Spaces at the end of a line are removed.
- Empty lines at the start and at the end are removed.

Everything else must match exactly: letter case, punctuation, spaces inside a line, the order of lines, and the number of lines. An extra explanation line from the model counts as a wrong answer. Add "Return only the output. No explanation. No markdown." to your prompt.

## Run the checks

From the `exceller-prep/prompts` folder:

```bash
# auto mode: needs an OpenAI-compatible API key
export OPENAI_API_KEY=sk-...
export OPENAI_MODEL=gpt-4o-mini              # optional, this is the default
export OPENAI_BASE_URL=https://api.openai.com/v1   # optional

python3 run_eval.py 1                # sample + hidden cases
python3 run_eval.py 1 --samples      # only the 3 sample cases
python3 run_eval.py 1 --hidden       # only the 10 hidden cases

# manual mode: no API key needed
python3 run_eval.py 1 --manual
```

In manual mode, the runner prints the input for each case. Run your prompt with that input in any AI chat, paste the model output into the terminal, and finish with a line that has only `END`. The runner compares the output and shows a diff.

Without `OPENAI_API_KEY`, the runner uses manual mode automatically.

## Scoring

- `run_eval.py` prints PASS or FAIL for each case and a diff for each failure.
- Exit code is 0 only when every tested case passes.
- In the real test, one wrong character in the format can fail the whole case. Check spaces, commas, labels, and line breaks first.

## Time plan

- 5 minutes per task: read the rules, write the prompt, check the 3 samples.
- Then check the hidden cases. If a hidden case fails, read the diff and find which rule your prompt did not state.

## Reference timing

Each task has a 15-minute limit in the real test. Aim for 8–10 minutes per task in practice.
