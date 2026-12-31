# Task 10 — First Unique Character

## Problem

You get a string `s` with lowercase English letters.

Find the first character that appears only once. Return its index. If no such character exists, return `-1`.

## Function signature

Python: `first_uniq_char(s: str) -> int`

JavaScript: `firstUniqChar(s)`

## Example

```
Input:  "leetcode"
Output: 0
Reason: 'l' is the first character that appears only once.
```

## Constraints

- `0 <= s.length <= 10^5`
- `s` contains only lowercase English letters.

## Samples

| Input | Output |
|---|---|
| `s = "loveleetcode"` | `2` |
| `s = "aabb"` | `-1` |

## Hints

- Count each letter first, then scan from left to right.
- The empty string gives `-1`.

## Run the tests

```bash
python3 coding/run_tests.py 10
python3 coding/run_tests.py 10 --lang js
```
