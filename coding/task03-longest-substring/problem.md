# Task 03 — Longest Substring Without Repeating Characters

## Problem

You get a string `s`. Return the length of the longest substring that has no repeated characters.

A substring is a continuous part of the string.

## Function signature

Python: `length_of_longest_substring(s: str) -> int`

JavaScript: `lengthOfLongestSubstring(s)`

## Example

```
Input:  s = "abcabcbb"
Output: 3
Reason: "abc" is the longest substring with no repeated characters.
```

## Constraints

- `0 <= s.length <= 5 * 10^4`
- `s` can contain English letters, digits, symbols, and spaces.

## Samples

| Input | Output |
|---|---|
| `s = "bbbbb"` | `1` |
| `s = "pwwkew"` | `3` |

## Hints

- The empty string gives `0`.
- A sliding window with a map from character to its last index gives O(n).
- `"abba"` is a classic edge case. It gives `2`, not `3`.

## Run the tests

```bash
python3 coding/run_tests.py 3
python3 coding/run_tests.py 3 --lang js
```
