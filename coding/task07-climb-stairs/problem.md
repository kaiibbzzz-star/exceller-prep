# Task 07 — Climbing Stairs

## Problem

You climb a staircase with `n` steps.

Each move you can climb 1 step or 2 steps.

Return the number of different ways to reach the top.

## Function signature

Python: `climb_stairs(n: int) -> int`

JavaScript: `climbStairs(n)`

## Example

```
Input:  n = 3
Output: 3
Ways:   1+1+1, 1+2, 2+1
```

## Constraints

- `1 <= n <= 45`

## Samples

| Input | Output |
|---|---|
| `n = 2` | `2` |
| `n = 5` | `8` |

## Hints

- `ways(n) = ways(n - 1) + ways(n - 2)`.
- Plain recursion is too slow for `n = 45`. Use a loop or memoization.
- The answer fits in a normal integer for `n <= 45`.

## Run the tests

```bash
python3 coding/run_tests.py 7
python3 coding/run_tests.py 7 --lang js
```
