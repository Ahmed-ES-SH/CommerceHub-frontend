/*
  The orders of the products list: the column a sort names and whether it
  runs ascending or descending. The API does the sorting; a value it doesn't
  know is left out of the request.
*/

export type ProductSortKey = "name" | "price" | "stock" | "status";

export const productSorts = [
  "name",
  "name-desc",
  "price",
  "price-desc",
  "stock",
  "stock-desc",
  "status",
  "status-desc",
] as const;

export type ProductSort = (typeof productSorts)[number];

export function knownSort(value: string): ProductSort | null {
  return productSorts.find((sort) => sort === value) ?? null;
}

export function sortDirection(
  sort: ProductSort | null,
  key: ProductSortKey,
): "asc" | "desc" | "none" {
  if (sort === key) return "asc";
  if (sort === `${key}-desc`) return "desc";
  return "none";
}

/** The address's sort after a press on a column: ascending first, then the other way. */
export function nextSort(sort: ProductSort | null, key: ProductSortKey): ProductSort {
  return sortDirection(sort, key) === "asc" ? `${key}-desc` : key;
}
