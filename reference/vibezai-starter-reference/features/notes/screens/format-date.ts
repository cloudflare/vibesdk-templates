/** Formats a timestamp as a calendar date, for example 2026-03-14. */
export function formatDate(timestamp: number): string {
  return new Date(timestamp).toISOString().slice(0, 10);
}
