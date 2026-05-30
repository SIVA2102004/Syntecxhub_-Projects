/* ==========================================================================
   Date Utilities — dateUtils.js
   Helpers for formatting dates in the Notes app.
   ========================================================================== */

/**
 * formatDate
 * Converts an ISO date string into a human-readable absolute timestamp.
 *
 * @param   {string} dateString — ISO 8601 date string (e.g. from Date.toISOString())
 * @returns {string} Formatted string like "May 24, 2026 at 10:26 PM"
 *
 * @example
 *   formatDate('2026-05-24T22:26:00Z')
 *   // → "May 24, 2026 at 10:26 PM"  (varies by browser locale)
 */
export function formatDate(dateString) {
  if (!dateString) return '';

  const date = new Date(dateString);

  // Guard against invalid dates
  if (isNaN(date.getTime())) return '';

  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

/**
 * timeAgo
 * Returns a relative time string describing how long ago `dateString` occurred.
 * Uses manual calculation (no Intl.RelativeTimeFormat) for maximum compatibility.
 *
 * @param   {string} dateString — ISO 8601 date string
 * @returns {string} e.g. "just now", "5 minutes ago", "2 hours ago", "3 days ago"
 *
 * @example
 *   timeAgo(new Date(Date.now() - 60000).toISOString())
 *   // → "1 minute ago"
 */
export function timeAgo(dateString) {
  if (!dateString) return '';

  const date = new Date(dateString);

  // Guard against invalid dates
  if (isNaN(date.getTime())) return '';

  const now = Date.now();
  const diffMs = now - date.getTime();

  // Convert milliseconds to larger units
  const seconds = Math.floor(diffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  // Pick the most appropriate human-readable bucket
  if (seconds < 60) {
    return 'just now';
  }
  if (minutes === 1) {
    return '1 minute ago';
  }
  if (minutes < 60) {
    return `${minutes} minutes ago`;
  }
  if (hours === 1) {
    return '1 hour ago';
  }
  if (hours < 24) {
    return `${hours} hours ago`;
  }
  if (days === 1) {
    return '1 day ago';
  }
  if (days < 7) {
    return `${days} days ago`;
  }
  if (weeks === 1) {
    return '1 week ago';
  }
  if (weeks < 4) {
    return `${weeks} weeks ago`;
  }
  if (months === 1) {
    return '1 month ago';
  }
  if (months < 12) {
    return `${months} months ago`;
  }
  if (years === 1) {
    return '1 year ago';
  }
  return `${years} years ago`;
}
