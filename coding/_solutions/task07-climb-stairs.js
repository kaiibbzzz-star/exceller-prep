export function climbStairs(n) {
  let prev = 1;
  let current = 1;
  for (let i = 0; i < n - 1; i++) {
    const next = prev + current;
    prev = current;
    current = next;
  }
  return current;
}
