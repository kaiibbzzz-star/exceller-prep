# Task 05 — Valid Parentheses

## Problem

You get a string `s` with only these characters: `(`, `)`, `[`, `]`, `{`, `}`.

Return `true` if the brackets are valid. Brackets are valid when:

- Every open bracket has a close bracket of the same type.
- Open brackets close in the correct order.
- Every close bracket has a matching open bracket before it.

## Function signature

Python: `is_valid(s: str) -> bool`

JavaScript: `isValid(s)`

## Example

```
Input:  s = "()[]{}"
Output: true

Input:  s = "(]"
Output: false
```

## Constraints

- `0 <= s.length <= 10^4`
- `s` has only bracket characters.

## Samples

| Input | Output |
|---|---|
| `s = "([)]"` | `false` |
| `s = "{[]}"` | `true` |

## Hints

- An empty string is valid.
- Use a stack.
- A close bracket with an empty stack is invalid. A non-empty stack at the end is also invalid.

## Run the tests

```bash
python3 coding/run_tests.py 5
python3 coding/run_tests.py 5 --lang js
```
