/**
 * Format a Date as e.g. "May 14, 2026".
 */
export function formatDate(date: Date, locale = 'en-US'): string {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

/**
 * Format a Date as ISO yyyy‑mm‑dd (for <time datetime="">).
 */
export function isoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}
