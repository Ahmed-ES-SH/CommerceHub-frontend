import type { Paginated } from "@/app/lib/global/catalogTypes";

/** An empty page when the API fails or a search term is too short. */
export function emptyPage<T>(): Paginated<T> {
  return {
    data: [],
    meta: { current_page: 1, last_page: 1, per_page: 0, total: 0 },
  };
}

/** Normalise a page number to a positive integer, falling back to 1. */
export function pageNumber(page: number): number {
  return Number.isFinite(page) && page >= 1 ? Math.floor(page) : 1;
}
