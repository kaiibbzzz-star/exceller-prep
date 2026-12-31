# Task 02 — Valid Anagram

## Problem

You get two strings `s` and `t` with lowercase English letters.

Return `true` if `t` is an anagram of `s`. An anagram uses all letters exactly once, in any order. Otherwise return `false`.

## Function signature

Python: `is_anagram(s: str, t: str) -> bool`

JavaScript: `isAnagram(s, t)`

## Example

```
Input:  s = "anagram", t = "nagaram"
Output: true
```

## Constraints

- `1 <= s.length, t.length <= 5 * 10^4`
- `s` and `t` contain only lowercase English letters.

## Samples

| Input | Output |
|---|---|
| `s = "rat", t = "car"` | `false` |
| `s = "a", t = "a"` | `true` |

## Hints

- Include the empty string case: two empty strings are anagrams.
- Check lengths first.
- A letter count array or a hash map gives O(n).

## Run the tests

```bash
python3 coding/run_tests.py 2
python3 coding/run_tests.py 2 --lang js
```
