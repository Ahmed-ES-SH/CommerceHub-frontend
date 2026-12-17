import type { VendorProductStatus, VendorProductSummary } from "@/app/lib/dashboard/vendorTypes";

/*
  The orders of the products list: the column a sort names and whether it
  runs ascending or descending. A value the server doesn't know keeps the
  list as the API sent it.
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

const STATUS_ORDER: Record<VendorProductStatus, number> = {
  active: 0,
  draft: 1,
  archived: 2,
};

function sortValue(sort: ProductSort, product: VendorProductSummary): string | number {
  if (sort.startsWith("name")) return product.name;
  if (sort.startsWith("price")) return product.price_from_cents;
  if (sort.startsWith("stock")) return product.available;
  return STATUS_ORDER[product.status];
}

export function sortedProducts(
  items: VendorProductSummary[],
  sort: ProductSort | null,
): VendorProductSummary[] {
  if (!sort) return items;
  const sign = sort.endsWith("-desc") ? -1 : 1;
  return [...items].sort((first, second) => {
    const a = sortValue(sort, first);
    const b = sortValue(sort, second);
    const order =
      typeof a === "string" && typeof b === "string" ? a.localeCompare(b) : Number(a) - Number(b);
    return order * sign;
  });
}
