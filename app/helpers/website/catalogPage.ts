/** Normalise a page number to a positive integer, falling back to 1. */
export function pageNumber(page: number): number {
  return Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1;
}
