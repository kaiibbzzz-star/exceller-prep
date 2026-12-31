# Task 01 — Two Sum

## Problem

You get an array of integers `nums` and an integer `target`.

Find two numbers in `nums` that add up to `target`. Return their indices as `[i, j]` with `i < j`.

There is exactly one valid answer. You may not use the same element twice.

## Function signature

Python: `two_sum(nums: list[int], target: int) -> list[int]`

JavaScript: `twoSum(nums, target)`

## Example

```
Input:  nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
Reason: nums[0] + nums[1] = 2 + 7 = 9
```

## Constraints

- `2 <= nums.length <= 10^4`
- `-10^9 <= nums[i] <= 10^9`
- `-10^9 <= target <= 10^9`
- Exactly one valid answer exists.

## Samples

| Input | Output |
|---|---|
| `nums = [3, 2, 4], target = 6` | `[1, 2]` |
| `nums = [3, 3], target = 6` | `[0, 1]` |

## Hints

- A brute-force loop works but is O(n^2). The hidden cases include large inputs.
- A hash map from value to index gives O(n).

## Run the tests

From the `exceller-prep` folder:

```bash
python3 coding/run_tests.py 1
python3 coding/run_tests.py 1 --lang js
```
