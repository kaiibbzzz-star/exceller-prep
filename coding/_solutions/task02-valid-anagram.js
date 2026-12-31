export function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const counts = new Map();
  for (const ch of s) {
    counts.set(ch, (counts.get(ch) || 0) + 1);
  }
  for (const ch of t) {
    const left = (counts.get(ch) || 0) - 1;
    if (left < 0) return false;
    counts.set(ch, left);
  }
  return true;
}
