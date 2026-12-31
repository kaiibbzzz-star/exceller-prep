export function reverseWords(s) {
  return s.trim().split(/\s+/).filter(Boolean).reverse().join(' ');
}
