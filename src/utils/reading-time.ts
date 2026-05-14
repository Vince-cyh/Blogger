/**
 * Estimate reading time in whole minutes (~ 220 words / minute, includes CJK chars).
 * Returns at least 1.
 */
export function readingTime(text: string): number {
  if (!text) return 1;
  // Count CJK characters as one "word" each, and split the rest by whitespace.
  const cjk = (text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
  const words = text
    .replace(/[\u4e00-\u9fff\u3400-\u4dbf]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const total = words + cjk;
  return Math.max(1, Math.round(total / 220));
}
