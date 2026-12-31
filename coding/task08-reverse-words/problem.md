# Task 08 — Reverse Words in a String

## Problem

You get a string `s` with words and spaces.

Return a string with the words in reverse order. Join the words with one space. Remove extra spaces at the start, at the end, and between words.

## Function signature

Python: `reverse_words(s: str) -> str`

JavaScript: `reverseWords(s)`

## Example

```
Input:  "the sky is blue"
Output: "blue is sky the"

Input:  "  hello   world  "
Output: "world hello"
```

## Constraints

- `0 <= s.length <= 10^4`
- `s` contains English letters, digits, and spaces.

## Samples

| Input | Output |
|---|---|
| `s = "a good   example"` | `"example good a"` |
| `s = ""` | `""` |

## Hints

- Multiple spaces between words count as one separator.
- A string with only spaces gives `""`.

## Run the tests

```bash
python3 coding/run_tests.py 8
python3 coding/run_tests.py 8 --lang js
```
