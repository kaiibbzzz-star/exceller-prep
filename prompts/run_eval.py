#!/usr/bin/env python3
"""Run your prompt for one extraction task against the sample and hidden cases.

Usage (from the exceller-prep/prompts folder):
  python3 run_eval.py 1                # all cases (samples + hidden)
  python3 run_eval.py 1 --samples      # only the 3 sample cases
  python3 run_eval.py 1 --hidden       # only the 10 hidden cases
  python3 run_eval.py 1 --manual       # paste model outputs yourself
  python3 run_eval.py 1 --file my.md   # use another prompt file

Your prompt file is answers/taskNN.md. Put "{{input}}" where the case text
must go. If the file has no "{{input}}", the case text is added at the end.

Auto mode needs an OpenAI-compatible chat API:
  export OPENAI_API_KEY=...          (required for auto mode)
  export OPENAI_MODEL=gpt-4o-mini    (optional, this is the default)
  export OPENAI_BASE_URL=...         (optional)

Without OPENAI_API_KEY, the runner uses manual mode.
"""
import argparse
import difflib
import json
import os
import sys
import urllib.error
import urllib.request

ROOT = os.path.dirname(os.path.abspath(__file__))
CASES_DIR = os.path.join(ROOT, "cases")
ANSWERS_DIR = os.path.join(ROOT, "answers")


def normalize(text):
    """Compare text in the same way for every case.

    - Windows line endings become new lines.
    - Spaces at the end of a line are removed.
    - Empty lines at the start and at the end are removed.
    Everything else must match exactly: letter case, punctuation, spaces,
    order of lines, and the number of lines.
    """
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    lines = [line.rstrip() for line in text.split("\n")]
    while lines and lines[0] == "":
        lines.pop(0)
    while lines and lines[-1] == "":
        lines.pop()
    return "\n".join(lines)


def render_prompt(prompt, case_input):
    if "{{input}}" in prompt:
        return prompt.replace("{{input}}", case_input)
    return prompt.rstrip() + "\n\nINPUT:\n" + case_input


def call_model(rendered, api_key, model, base_url):
    url = base_url.rstrip("/") + "/chat/completions"
    payload = {
        "model": model,
        "temperature": 0,
        "messages": [{"role": "user", "content": rendered}],
    }
    request = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Content-Type": "application/json",
            "Authorization": "Bearer " + api_key,
        },
        method="POST",
    )
    with urllib.request.urlopen(request, timeout=90) as response:
        data = json.loads(response.read().decode("utf-8"))
    return data["choices"][0]["message"]["content"] or ""


def ask_manual(case):
    print("")
    print("--- INPUT ---")
    print(case["input"])
    print("--- END OF INPUT ---")
    print("Run your prompt with this input in your chosen AI chat, then paste the")
    print("model output below. Finish with a line that has only END.")
    lines = []
    for line in sys.stdin:
        stripped = line.rstrip("\n")
        if stripped == "END":
            break
        lines.append(stripped)
    return "\n".join(lines)


def find_task(query):
    names = sorted(
        name[:-5] for name in os.listdir(CASES_DIR) if name.endswith(".json")
    )
    q = query.strip().lower()
    if q.isdigit():
        q = "task" + q.zfill(2)
    elif q.startswith("task") and q[4:].isdigit():
        q = "task" + q[4:].zfill(2)
    for name in names:
        if name.lower() == q:
            return name
    sys.exit("Task '%s' not found. Available: %s" % (query, ", ".join(names)))


def show_diff(expected, got):
    diff = list(
        difflib.unified_diff(
            normalize(expected).split("\n"),
            normalize(got).split("\n"),
            fromfile="expected",
            tofile="got",
            lineterm="",
        )
    )
    for line in diff[:24]:
        print("      " + line)
    if len(diff) > 24:
        print("      ... (%d more diff lines)" % (len(diff) - 24))


def main():
    parser = argparse.ArgumentParser(
        description="Run your extraction prompt against the task cases."
    )
    parser.add_argument("task", help="Task number (1-15) or taskNN")
    parser.add_argument("--samples", action="store_true", help="Only the sample cases")
    parser.add_argument("--hidden", action="store_true", help="Only the hidden cases")
    parser.add_argument("--manual", action="store_true", help="Paste model outputs yourself")
    parser.add_argument("--file", help="Path to your prompt file (default: answers/taskNN.md)")
    args = parser.parse_args()

    task = find_task(args.task)
    number = task.replace("task", "task")
    with open(os.path.join(CASES_DIR, task + ".json"), "r", encoding="utf-8") as f:
        data = json.load(f)

    prompt_path = args.file or os.path.join(ANSWERS_DIR, number + ".md")
    if not os.path.exists(prompt_path):
        sys.exit(
            "Prompt file not found: %s\n"
            "Write your prompt there first. Use {{input}} for the text to extract." % prompt_path
        )
    with open(prompt_path, "r", encoding="utf-8") as f:
        prompt = f.read().strip()
    if not prompt:
        sys.exit("Prompt file is empty: %s" % prompt_path)

    api_key = os.environ.get("OPENAI_API_KEY", "").strip()
    manual = args.manual or not api_key
    groups = ["samples", "hidden"]
    if args.samples and not args.hidden:
        groups = ["samples"]
    if args.hidden and not args.samples:
        groups = ["hidden"]

    mode = "manual" if manual else "auto (model=%s)" % os.environ.get("OPENAI_MODEL", "gpt-4o-mini")
    print("Task:   %s — %s" % (task, data.get("title", "")))
    print("Prompt: %s" % prompt_path)
    print("Mode:   %s" % mode)
    print("=" * 60)

    totals = {}
    anything_failed = False
    for group in groups:
        cases = data[group]
        passed = 0
        for case in cases:
            if manual:
                got = ask_manual(case)
            else:
                rendered = render_prompt(prompt, case["input"])
                try:
                    got = call_model(
                        rendered,
                        api_key,
                        os.environ.get("OPENAI_MODEL", "gpt-4o-mini"),
                        os.environ.get("OPENAI_BASE_URL", "https://api.openai.com/v1"),
                    )
                except urllib.error.HTTPError as exc:
                    body = exc.read().decode("utf-8", "replace")[:300]
                    print("API error (HTTP %s): %s" % (exc.code, body))
                    return 2
                except Exception as exc:  # noqa: BLE001
                    print("API error: %s" % exc)
                    return 2
            ok = normalize(got) == normalize(case["expected"])
            if ok:
                passed += 1
                print("PASS  [%s] %s" % (group, case["id"]))
            else:
                anything_failed = True
                print("FAIL  [%s] %s" % (group, case["id"]))
                show_diff(case["expected"], got)
        totals[group] = (passed, len(cases))
        if group == "samples":
            print("-" * 60)

    print("=" * 60)
    parts = []
    for group in groups:
        passed, total = totals[group]
        parts.append("%s %d/%d" % (group, passed, total))
    grand_passed = sum(p for p, _ in totals.values())
    grand_total = sum(t for _, t in totals.values())
    print("Score: %s (%d/%d, %.0f%%)" % (
        ", ".join(parts), grand_passed, grand_total, 100.0 * grand_passed / max(grand_total, 1)
    ))
    return 1 if anything_failed else 0


if __name__ == "__main__":
    sys.exit(main())
