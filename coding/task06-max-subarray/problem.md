# Task 06 — Maximum Subarray

## Problem

You get a non-empty array of integers `nums`.

Find the continuous part (subarray) with the largest sum. Return that sum.

A subarray must have at least one number.

## Function signature

Python: `max_subarray(nums: list[int]) -> int`

JavaScript: `maxSubarray(nums)`

## Example

```
Input:  nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Output: 6
Reason: The subarray [4, -1, 2, 1] has the largest sum, 6.
```

## Constraints

- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`

## Samples

| Input | Output |
|---|---|
| `nums = [1]` | `1` |
| `nums = [5, 4, -1, 7, 8]` | `23` |

## Hints

- All numbers can be negative. In that case the answer is the largest single number.
- Kadane's algorithm runs in O(n): keep the best sum that ends at the current position.
- Do not start the best sum at `0`. That fails for all-negative input.

## Run the tests

```bash
python3 coding/run_tests.py 6
python3 coding/run_tests.py 6 --lang js
```
