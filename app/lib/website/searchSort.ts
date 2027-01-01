/*
  How the search results can be ordered on the results page. The address
  carries the value; anything else means the closest names first.
*/
export const SEARCH_SORTS = ["price_asc", "price_desc"] as const;

export type SearchSort = (typeof SEARCH_SORTS)[number];

export function parseSearchSort(value: string | undefined): SearchSort | undefined {
  return SEARCH_SORTS.find((sort) => sort === value);
}
