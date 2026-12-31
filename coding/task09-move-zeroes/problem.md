# Task 09 — Move Zeroes

## Problem

You get an array of integers `nums`.

Move all `0` values to the end of the array. Keep the order of the non-zero values.

Return the changed array. Try to do it in one pass and without a second array.

## Function signature

Python: `move_zeroes(nums: list[int]) -> list[int]`

JavaScript: `moveZeroes(nums)`

## Example

```
Input:  [0, 1, 0, 3, 12]
Output: [1, 3, 12, 0, 0]
```

## Constraints

- `0 <= nums.length <= 10^4`
- `-10^9 <= nums[i] <= 10^9`

## Samples

| Input | Output |
|---|---|
| `[0]` | `[0]` |
| `[1, 2, 3]` | `[1, 2, 3]` |

## Hints

- Zero can also be a normal non-zero value? No: every `0` moves to the end.
- A two-pointer method works: `write` points to the next place for a non-zero value.
- Check the empty array and the all-zero array.

## Run the tests

```bash
python3 coding/run_tests.py 9
python3 coding/run_tests.py 9 --lang js
```
