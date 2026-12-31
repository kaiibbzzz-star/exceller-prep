# Task 11 — Container With Most Water

## Problem

You get an array `height`. Each number is the height of a vertical line at that position.

Pick two lines. Together with the bottom line they make a container. The container holds `min(height[i], height[j]) * (j - i)` units of water.

Return the largest amount of water that a container can hold.

## Function signature

Python: `max_area(height: list[int]) -> int`

JavaScript: `maxArea(height)`

## Example

```
Input:  [1, 8, 6, 2, 5, 4, 8, 3, 7]
Output: 49
Reason: Lines at index 1 and index 8: min(8, 7) * 7 = 49.
```

## Constraints

- `2 <= height.length <= 10^5`
- `0 <= height[i] <= 10^4`

## Samples

| Input | Output |
|---|---|
| `[1, 1]` | `1` |
| `[4, 3, 2, 1, 4]` | `16` |

## Hints

- A brute-force pair check is O(n^2) and fails on large cases.
- Two pointers: start with the widest container. Move the pointer on the shorter line inward.
- `[2, 0, 2]` gives `4`.

## Run the tests

```bash
python3 coding/run_tests.py 11
python3 coding/run_tests.py 11 --lang js
```
