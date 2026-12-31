# Question banks

Four question banks as JSON, plus a simple practice quiz page. No timer on this page; use `../runner/index.html` for timed practice.

## Files

| File | Content |
|---|---|
| `english.json` | 60 MCQs: grammar, sentence correction, vocabulary, reading |
| `speaking.json` | 10 speaking prompts with tips and a time limit |
| `code_reading.json` | 40 MCQs: pseudocode, Python, JavaScript, bug spotting, tracing |
| `ai_literacy.json` | 30 MCQs: tokens, context, training data, hallucination, limits, responsible AI, prompt basics |
| `situational.json` | 20 scenarios. Each has a best answer, a worst answer, and the reasoning |
| `quiz.html` + `quiz.js` | The practice quiz page. Open `quiz.html` in a browser |
| `build_data.py` | Builds `data.js` from the JSON files. Needed because browsers block `fetch` from `file://` |
| `data.js` | Generated file with all banks in one script. Do not edit by hand |

## How to use the quiz page

1. Open `bans/quiz.html` in any browser (double-click it).
2. Pick a bank in the top-right list.
3. Choose one answer and click **Check answer**. The page shows the correct answer and the reason.
4. Use **Next question** and **See results** at the end. The result lists the questions you missed.

The situational bank counts the best choice as correct. Its feedback shows both the best and the worst choice with the reasoning.

The speaking bank has a timer for each prompt. Start it and speak until time is up.

## Edit a bank

1. Change the JSON file.
2. Run `python3 build_data.py` in this folder.
3. Refresh `quiz.html` in the browser.

The JSON files are the source of truth. Keep the same fields:

- MCQ banks: `id`, `topic`, `prompt`, `options` (4 texts), `answer` (index 0–3), `explanation`. Reading questions can also have `passage`.
- Situational: `id`, `scenario`, `options`, `best` (index), `worst` (index, different from `best`), `reasoning`.
- Speaking: `prompts` with `id`, `seconds`, `prompt`, `tip`.

## Check the files are valid

From the `exceller-prep` folder:

```bash
python3 banks/build_data.py
```
