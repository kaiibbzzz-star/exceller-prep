# Coding practice

12 problems in the Capgemini / HackerRank style: one function, hidden test cases, partial marks.

## Folder layout

- `taskNN-name/problem.md` — the task. Read this first.
- `taskNN-name/starter.py` — Python starter. Write your answer here.
- `taskNN-name/starter.js` — JavaScript starter. Write your answer here.
- `_cases/taskNN.json` — hidden test cases. Treat them as hidden: do not read them before you solve the task.
- `_solutions/` — reference answers. Look only after you try, or when you are stuck for more than 10 minutes.
- `run_tests.py` — the test runner.

## How to run the tests

From the `exceller-prep` folder:

```bash
# Python answer (starter.py in the task folder)
python3 coding/run_tests.py 1

# JavaScript answer (starter.js in the task folder)
python3 coding/run_tests.py 1 --lang js

# Test a different file
python3 coding/run_tests.py 1 --file /path/to/my_answer.py

# Test the reference solution
python3 coding/run_tests.py 1 --solution
python3 coding/run_tests.py 1 --lang js --solution
```

`1` is the task number. You can also write a part of the name, for example `python3 coding/run_tests.py two-sum`.

The runner prints PASS or FAIL for each case and a final score. Exit code is 0 only when all cases pass.

## Rules for timed practice

- Timer on, no pausing.
- Before you submit, test your own edge cases: empty input, one element, duplicates, all-same values, negative numbers, largest allowed size.
- For JavaScript, keep the `export function` form in `starter.js`. The runner imports the file as an ES module.
- Only Python 3 standard library and plain JavaScript (Node) are needed.

## Reference timing

Easy tasks: 15 minutes. Medium tasks: 25 minutes. If you pass in less time, do a second task.
