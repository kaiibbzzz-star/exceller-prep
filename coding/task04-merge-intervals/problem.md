# Task 04 — Merge Intervals

## Problem

You get a list of intervals. Each interval is `[start, end]` with `start <= end`.

Merge all intervals that overlap or touch. Return the merged intervals sorted by start.

Two intervals touch when one ends at the same number where the other starts, for example `[1, 4]` and `[4, 5]`. They merge into `[1, 5]`.

The input intervals are not sorted.

## Function signature

Python: `merge_intervals(intervals: list[list[int]]) -> list[list[int]]`

JavaScript: `mergeIntervals(intervals)`

## Example

```
Input:  [[1, 3], [2, 6], [8, 10], [15, 18]]
Output: [[1, 6], [8, 10], [15, 18]]
```

## Constraints

- `0 <= intervals.length <= 10^4`
- `intervals[i].length == 2`
- `-10^4 <= start <= end <= 10^4`

## Samples

| Input | Output |
|---|---|
| `[[1, 4], [4, 5]]` | `[[1, 5]]` |
| `[]` | `[]` |

## Hints

- Sort by start first.
- After sorting, only the last merged interval can overlap the next one.
- Return new lists. Do not change the input.

## Run the tests

```bash
python3 coding/run_tests.py 4
python3 coding/run_tests.py 4 --lang js
```
