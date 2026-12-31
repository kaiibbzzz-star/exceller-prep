# Capgemini Exceller 2027 · Five full mock tests

Run `npm start` in this folder and open [the practice dashboard](http://127.0.0.1:4177/). Choose **Mock tests** for stages 2–5, or open [English](http://127.0.0.1:4177/#english) for five independent 30-minute Stage 1 tests. The new runner uses Node and the macOS Command Line Tools already installed on this Mac.

[Practice instructions and checks](practice/README.md) · [Audit and source log](practice/AUDIT.md)

## Original offline kit


A complete offline practice kit for the Capgemini Exceller assessment. It covers the 5 stages in the prep deck and the additional areas on the poster.

## Folder map

| Folder | What is inside | How to use |
|---|---|---|
| `coding/` | 12 problems (easy to medium), each with `problem.md`, Python and JavaScript starters, 12+ hidden test cases, and reference answers in `_solutions/` | Solve in `starter.py` or `starter.js`, then run `python3 coding/run_tests.py <number>` |
| `debugging/` | 6 small Vite + React projects, each with one bug, a README task, locked test files, and reference fixes in `_solutions/` | Fix `src/App.jsx`, then run `npm test -w debugging/<repo>` |
| `features/` | 4 Vite + React projects with a feature task and acceptance criteria, tests per criterion, and reference answers in `_solutions/` | Build the feature in `src/App.jsx`, then run `npm test -w features/<repo>` |
| `prompts/` | 15 prompt-engineering extraction tasks (scenario, fields, exact output format, 3 sample cases, 10 hidden cases) and `run_eval.py` | Write your prompt in `prompts/answers/taskNN.md`, then run `python3 prompts/run_eval.py <number>` |
| `banks/` | 4 JSON question banks (English 60, code reading 40, AI literacy 30, situational 20) plus 10 speaking prompts and `quiz.html` | Open `banks/quiz.html` in a browser |
| `runner/` | One local mock runner page: section picker, countdown timer, no pause, auto-submit at 00:00, score summary, full mock mode with a weak-area report | Open `runner/index.html` in a browser |

## One-time setup

1. Python 3.9 or newer (no extra packages needed).
2. Node.js 18 or newer with npm.
3. Install the React test packages from the `exceller-prep` folder:

```bash
cd exceller-prep
npm install
```

This installs the packages for all 10 React projects in one step. It needs internet access the first time. Run tests with `npm test -w <folder>`. Open the dev app with `npm run dev -w <folder>`.

## Quick start

```bash
# Coding: run one task (Python and JavaScript)
python3 coding/run_tests.py 1
python3 coding/run_tests.py 1 --lang js
python3 coding/run_tests.py --list

# React debugging: one repo
npm test -w debugging/dbg01-stale-state

# React features: one repo
npm test -w features/feat01-carousel

# Prompt engineering (manual mode works without a key)
python3 prompts/run_eval.py 1 --manual

# Prompt engineering (auto mode needs an OpenAI-compatible key)
export OPENAI_API_KEY=sk-...
python3 prompts/run_eval.py 1

# Banks quiz: open in a browser
open banks/quiz.html

# Timed mock runner: open in a browser
open runner/index.html
```

## 7-day plan (3 × 30 min per day)

| Day | Block 1 | Block 2 | Block 3 |
|---|---|---|---|
| **Sun 20** Baseline | `coding/` one timed easy-medium task (25 min + 5 review). Check your application status first. | `banks/quiz.html`: AI literacy and English warm-up | AI literacy notes: tokens, context, training data, hallucination, limits |
| **Mon 21** | `coding/` strings and hash maps (tasks 1, 2, 3, 5), with empty/duplicate/boundary tests | `debugging/dbg01-stale-state` (15 min timed) | 20 English questions + 5 min recording yourself (speaking prompts) |
| **Tue 22** | `coding/` two pointers and sorting (tasks 4, 9, 11, 12) | `features/feat01-carousel` (20 min timed + 10 review) | `banks/quiz.html`: code reading bank |
| **Wed 23** | `prompts/` 3 tasks (for example 1, 4, 7). Match the exact output format. | `banks/quiz.html`: situational bank and AI literacy bank | Code reading and bug spotting: `banks/quiz.html` |
| **Thu 24** | `coding/` one timed task (25 min) | Two debugging repos back to back, 15 min each (for example dbg02 and dbg06) | Mixed timed quiz in `runner/index.html` |
| **Fri 25** Mini-mock | Full mock: `runner/index.html` → Start full mock. Work in test order with the timer. | | |
| **Sat 26** | Fix the weakest sections from the Friday report | One more timed coding task | Light revision + sleep early |

If your test date is later than Dec 26, repeat Days 2–5 with new tasks and repos.

## Rules for every session

- Timer on, no pausing.
- Run your own edge cases: empty input, one element, repeats, maximum size, negative values.
- On React days, treat AI help as "explain the error / suggest files to inspect / list edge cases". Do not ask it to write the fix.
- After each section, write down one sentence about what went wrong.

## How the runner scores

- Problem Solving, AI-Assisted Debugging, AI-Assisted Feature Dev, and Prompt Engineering are **self-scored** (0–100). Use the test result: percent of cases passed for coding, percent of tests passed for React tasks, percent of matching prompt cases.
- English, Code reading, AI literacy, and Situational judgement are scored by the runner. Unanswered questions count as wrong.
- Full mock time: 25 + 15 + 20 + 15 + 10 + 8 + 6 + 6 = 105 minutes. The timer does not pause. When it reaches 00:00, the section submits itself.
- Levels in the weak-area report: below 60% = Weak, 60–79% = OK, 80% or more = Strong.
- The last full mock report is saved in the browser (localStorage) and can be opened again from the home page of the runner.

## Assumptions made while building

1. **Test format**: follows the prep deck: Problem Solving (~25 min), AI-Assisted Debugging (~15 min), AI-Assisted Feature Dev (~20 min), Prompt Engineering (~15 min). The written banks are extra practice for the poster areas (English, AI literacy, situational).
2. **Prompt auto mode**: uses an OpenAI-compatible chat API. `OPENAI_API_KEY` is the only required variable. `OPENAI_MODEL` (default `gpt-4o-mini`) and `OPENAI_BASE_URL` (default `https://api.openai.com/v1`) are optional. Temperature is 0.
3. **Prompt comparison**: exact match after trimming trailing spaces and blank lines at the start and end. Letter case, punctuation, inner spaces, line order, and line count must match.
4. **Prompt manual mode**: without `OPENAI_API_KEY`, the runner reads the model output from your pasted text and ends at a line with only `END`.
5. **Prompt hidden cases** live in `prompts/cases/` next to the samples. Treat them as hidden: do not open them before you write your prompt. The task files only show the 3 samples.
6. **Coding tasks**: 12 problems with 12–14 cases each, not 10, to give more edge coverage. All functions return a value (also the in-place task 09) so the runner can compare outputs. Python answers are plain functions; JavaScript answers use `export function`.
7. **React repos**: one shared `npm install` at the root with npm workspaces. Test files and data files are locked by convention (listed in each README); they are not set read-only on disk, so you can always rerun `npm test`.
8. **React feature tasks** state the exact labels, texts, and element types in the README so the visible tests are fair. In the real test, the acceptance criteria may be less explicit.
9. **Situational bank**: the best choice counts as correct in the quiz page and the runner. The reasoning shows both the best and the worst choice.
10. **Speaking prompts**: a timer only. Scoring is done by you (or a partner) against the tip and clear speaking.
11. **Banks quiz page** has no timer (it is for learning with explanations). The timer lives in the runner.
12. **Weak-area suggestions** in the runner are static text per section.
13. **No environment access**: the prompt evaluator never reads the hidden expected answers during a model call; it only compares after the answer comes back.
14. **Offline**: everything works offline except `npm install` (first time) and prompt auto mode.

## What was built and verified

Built:

- [x] 12 coding tasks × (problem, Python starter, JavaScript starter, cases, 2 reference answers) + `run_tests.py`
- [x] 6 debugging repos (stale state, dependency array, missing key, mutated state, conditional render, async race) + reference fixes
- [x] 4 feature repos (carousel, search + filter, pagination, form validation) + reference answers
- [x] 15 prompt tasks × (task file, 3 sample + 10 hidden cases) + `run_eval.py` (auto + manual + diffs)
- [x] 4 question banks (60 + 40 + 30 + 20 MCQs) + 10 speaking prompts + `quiz.html` + data build script
- [x] Mock runner with section picker, countdown timer, auto-submit, score summary, full mock mode, weak-area report, last-report storage

Verified:

- [x] Coding: all 12 reference answers pass 100% of cases in Python and JavaScript. All 12 × 2 starters fail (24/24).
- [x] Debugging: each repo fails its tests on the starter code and passes 100% with the reference fix (starter code left in place).
- [x] Features: each repo fails its tests on the starter code and passes 100% with the reference answer (starter code left in place).
- [x] Prompts: all 15 case files have 3 samples + 10 hidden cases, and the sample inputs/outputs match the task files. Manual mode scores 13/13 on correct outputs, reports a diff and exit code 1 on a wrong output, and gives a clear error when the prompt file is missing. Auto mode was tested against a local stub server (mode selection, API call, scoring, diff shown).
- [x] Banks: JSON files validated (counts, unique IDs, option counts, answer indexes, best ≠ worst, reasons present). `build_data.py` builds `data.js`.
- [x] Browser check: the runner home, an English section (answer → submit → 6/15 summary), the full 8-section mock flow (self-scores and quiz scores → 51% report with weak areas), and timer auto-submit at 00:00 all worked. The banks quiz page worked for checking answers, explanations, situational reasoning, results, and the speaking timer. No console errors.
- [ ] Not checked: the React dev apps (`npm run dev`) in a browser. Only their test suites were run. The runner was not opened directly with `file://` (it was served from `127.0.0.1`), but it loads only relative scripts, which also work from `file://`.
