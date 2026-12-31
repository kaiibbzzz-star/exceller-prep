# Task 12 — Top K Frequent Numbers

## Problem

You get an array of integers `nums` and an integer `k`.

Return the `k` numbers that appear most often.

Sort the answer by count from high to low. If two numbers have the same count, the smaller number comes first.

## Function signature

Python: `top_k_frequent(nums: list[int], k: int) -> list[int]`

JavaScript: `topKFrequent(nums, k)`

## Example

```
Input:  nums = [1, 1, 1, 2, 2, 3], k = 2
Output: [1, 2]
```

## Constraints

- `1 <= nums.length <= 10^5`
- `-10^4 <= nums[i] <= 10^4`
- `1 <= k <= number of different values in nums`

## Samples

| Input | Output |
|---|---|
| `nums = [1], k = 1` | `[1]` |
| `nums = [1, 2], k = 2` | `[1, 2]` |

## Hints

- Count with a hash map, then sort by `(-count, value)`.
- The tie-break rule is part of the test cases. Do not skip it.

## Run the tests

```bash
python3 coding/run_tests.py 12
python3 coding/run_tests.py 12 --lang js
```
