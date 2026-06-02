/**
 * Format a number with commas  e.g. 1284 → "1,284"
 */
export function formatNumber(n) {
  return Number(n).toLocaleString('en-US');
}

/**
 * Format weight – API returns a plain float (e.g. 2.5)
 * → "2.5 kg"   for small values
 * → "1,200 kg" for large values
 */
export function formatWeight(kg) {
  const n = Number(kg);
  if (Number.isNaN(n)) return '—';
  // Use locale string for thousands but keep decimals only when present
  const formatted = n % 1 === 0
    ? n.toLocaleString('en-US')
    : n.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  return `${formatted} kg`;
}

/**
 * Format a date-only string "2026-05-21" → "May 21, 2026"
 * Also handles full ISO timestamps (keeps only the date part).
 */
export function formatDate(dateString) {
  if (!dateString) return '—';
  // Take only the date portion to avoid timezone shifting
  const datePart = dateString.split('T')[0];
  const [year, month, day] = datePart.split('-').map(Number);
  const d = new Date(year, month - 1, day); // local midnight – no TZ shift
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Normalise a status string to match STATUS_CONFIG keys.
 * Handles mixed casing / spaces from the API  e.g. "In Transit" → "in_transit"
 */
export function normaliseStatus(raw = '') {
  return raw.toLowerCase().replace(/\s+/g, '_');
}

/**
 * Capitalise each word in a snake_case or spaced string.
 * e.g. "consumer_goods" → "Consumer Goods"
 */
export function formatCategory(raw = '') {
  return raw
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

/**
 * Build a compact page range with ellipsis for the pagination bar.
 * Returns an array of page numbers (integers) and '...' strings.
 */
export function buildPageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  if (current <= 4) {
    return [1, 2, 3, 4, 5, '...', total];
  }
  if (current >= total - 3) {
    return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  }
  return [1, '...', current - 1, current, current + 1, '...', total];
}
