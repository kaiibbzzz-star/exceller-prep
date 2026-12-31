#!/usr/bin/env python3
"""Run the hidden test cases for one coding task.

Usage (from the exceller-prep folder):
  python3 coding/run_tests.py <task> [--lang py|js] [--file PATH] [--solution]
  python3 coding/run_tests.py --list

<task> can be a number (1), a prefix (task03), or a part of the name (longest).
"""
import argparse
import copy
import importlib.util
import json
import os
import shutil
import signal
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.abspath(__file__))
CASES_DIR = os.path.join(ROOT, "_cases")
SOL_DIR = os.path.join(ROOT, "_solutions")
CASE_TIMEOUT = 5      # seconds for one Python case
JS_TIMEOUT = 30       # seconds for all JavaScript cases


def list_tasks():
    names = sorted(os.listdir(CASES_DIR))
    for name in names:
        if name.endswith(".json"):
            print(name[:-5])


def find_task(query):
    tasks = [n[:-5] for n in sorted(os.listdir(CASES_DIR)) if n.endswith(".json")]
    q = query.strip().lower()
    if q.isdigit():
        q = q.zfill(2)
        for t in tasks:
            if t.startswith("task" + q):
                return t
    exact = [t for t in tasks if t.lower() == q or t.lower() == "task" + q]
    if exact:
        return exact[0]
    part = [t for t in tasks if q in t.lower()]
    if len(part) == 1:
        return part[0]
    if len(part) > 1:
        sys.exit("Task '%s' is not unique. Matches: %s" % (query, ", ".join(part)))
    sys.exit("Task '%s' not found. Run with --list to see all tasks." % query)


def load_cases(task):
    with open(os.path.join(CASES_DIR, task + ".json"), "r", encoding="utf-8") as f:
        return json.load(f)


def normalize(value):
    """Make the value JSON-like so tuple/list and dict order do not matter."""
    return json.loads(json.dumps(value))


# ----------------------------------------------------------------- Python

class _CaseTimeout(Exception):
    pass


def _on_alarm(signum, frame):
    raise _CaseTimeout()


def load_python(path):
    spec = importlib.util.spec_from_file_location("candidate_py", path)
    if spec is None or spec.loader is None:
        raise RuntimeError("Cannot load Python file: %s" % path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


def run_python(path, data):
    try:
        module = load_python(path)
    except Exception as exc:  # noqa: BLE001
        return [{"error": "Could not import file: %s" % exc} for _ in data["cases"]]
    fn = getattr(module, data["function_py"], None)
    if not callable(fn):
        msg = "Function '%s' not found in %s" % (data["function_py"], os.path.basename(path))
        return [{"error": msg} for _ in data["cases"]]

    results = []
    has_alarm = hasattr(signal, "SIGALRM")
    if has_alarm:
        signal.signal(signal.SIGALRM, _on_alarm)
    for case in data["cases"]:
        try:
            if has_alarm:
                signal.alarm(CASE_TIMEOUT)
            got = fn(*copy.deepcopy(case["args"]))
            if has_alarm:
                signal.alarm(0)
            results.append({"ok": True, "got": normalize(got)})
        except Exception as exc:  # noqa: BLE001
            if has_alarm:
                signal.alarm(0)
            if isinstance(exc, _CaseTimeout):
                results.append({"ok": False, "error": "timeout after %ds (endless loop?)" % CASE_TIMEOUT})
            else:
                results.append({"ok": False, "error": "%s: %s" % (type(exc).__name__, exc)})
    return results


# ----------------------------------------------------------------- JavaScript

JS_HARNESS = r"""
import { pathToFileURL } from 'node:url';
import { readFileSync } from 'node:fs';

const [, , file, fnName, casesFile] = process.argv;
const cases = JSON.parse(readFileSync(casesFile, 'utf8')).cases;
const out = [];
try {
  const mod = await import(pathToFileURL(file).href);
  const fn = mod[fnName];
  if (typeof fn !== 'function') {
    throw new Error(`Export '${fnName}' not found (use: export function ${fnName}(...) { ... })`);
  }
  for (const c of cases) {
    try {
      const args = structuredClone(c.args);
      const got = await fn(...args);
      out.push({ ok: true, got: got === undefined ? null : got });
    } catch (e) {
      out.push({ ok: false, error: (e && e.stack ? e.stack.split('\n')[0] : String(e)) });
    }
  }
} catch (e) {
  const msg = (e && e.message) ? e.message : String(e);
  for (const _ of cases) out.push({ ok: false, error: msg });
}
console.log(JSON.stringify(out));
"""


def run_js(path, data):
    tmp = tempfile.mkdtemp(prefix="exceller-js-")
    try:
        harness = os.path.join(tmp, "harness.mjs")
        with open(harness, "w", encoding="utf-8") as f:
            f.write(JS_HARNESS)
        # Copy to .mjs so the runner can import the answer as an ES module.
        candidate = os.path.join(tmp, "candidate.mjs")
        shutil.copyfile(path, candidate)
        cases_file = os.path.join(tmp, "cases.json")
        with open(cases_file, "w", encoding="utf-8") as f:
            json.dump(data, f)
        try:
            proc = subprocess.run(
                ["node", harness, candidate, data["function_js"], cases_file],
                capture_output=True, text=True, timeout=JS_TIMEOUT
            )
        except subprocess.TimeoutExpired:
            return [{"ok": False, "error": "timeout after %ds (endless loop?)" % JS_TIMEOUT}
                    for _ in data["cases"]]
        except FileNotFoundError:
            return [{"ok": False, "error": "node was not found. Install Node.js first."}
                    for _ in data["cases"]]
        if proc.returncode != 0 and not proc.stdout.strip():
            msg = (proc.stderr.strip().splitlines() or ["node failed"])[0]
            return [{"ok": False, "error": msg} for _ in data["cases"]]
        lines = [ln for ln in proc.stdout.splitlines() if ln.strip().startswith("[")]
        if not lines:
            msg = (proc.stderr.strip().splitlines() or ["no output from node"])[0]
            return [{"ok": False, "error": msg} for _ in data["cases"]]
        try:
            return json.loads(lines[-1])
        except Exception as exc:  # noqa: BLE001
            return [{"ok": False, "error": "bad output from node: %s" % exc}
                    for _ in data["cases"]]
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


# ----------------------------------------------------------------- main

def short(value, limit=90):
    text = json.dumps(value, ensure_ascii=False)
    return text if len(text) <= limit else text[:limit - 3] + "..."


def main():
    parser = argparse.ArgumentParser(description="Run hidden test cases for one coding task.")
    parser.add_argument("task", nargs="?", help="Task number, name prefix, or part of the name")
    parser.add_argument("--lang", choices=["py", "js"], default="py", help="Language (default: py)")
    parser.add_argument("--file", help="Path to your answer file")
    parser.add_argument("--solution", action="store_true", help="Test the reference solution")
    parser.add_argument("--list", action="store_true", help="List all tasks")
    args = parser.parse_args()

    if args.list:
        list_tasks()
        return 0
    if not args.task:
        parser.print_help()
        return 2

    task = find_task(args.task)
    data = load_cases(task)
    task_dir = os.path.join(ROOT, task)

    if args.file:
        path = os.path.abspath(args.file)
    elif args.solution:
        ext = "py" if args.lang == "py" else "js"
        path = os.path.join(SOL_DIR, "%s.%s" % (task, ext))
    else:
        ext = "py" if args.lang == "py" else "js"
        path = os.path.join(task_dir, "starter.%s" % ext)

    if not os.path.exists(path):
        sys.exit("File not found: %s" % path)

    print("Task:   %s" % task)
    print("File:   %s" % path)
    print("Cases:  %d" % len(data["cases"]))
    print("-" * 60)

    if args.lang == "py":
        results = run_python(path, data)
    else:
        results = run_js(path, data)

    passed = 0
    for i, (case, res) in enumerate(zip(data["cases"], results), 1):
        match = bool(res.get("ok")) and res.get("got") == case["expected"]
        if match:
            passed += 1
            print("PASS  case %d" % i)
        else:
            print("FAIL  case %d" % i)
            print("      input:    %s" % short(case["args"]))
            print("      expected: %s" % short(case["expected"]))
            if res.get("ok"):
                print("      got:      %s" % short(res.get("got")))
            else:
                print("      error:    %s" % res.get("error"))

    total = len(data["cases"])
    print("-" * 60)
    print("Score: %d / %d cases passed (%.0f%%)" % (passed, total, 100.0 * passed / max(total, 1)))
    return 0 if passed == total else 1


if __name__ == "__main__":
    sys.exit(main())
