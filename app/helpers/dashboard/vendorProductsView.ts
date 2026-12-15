import type { VendorProductList } from "@/app/helpers/dashboard/getVendorProducts";
import {
  shelfFlags,
  shiftShelf,
  stockSummary,
  type ShelfFlags,
} from "@/app/helpers/dashboard/vendorStock";
import {
  vendorProductStatuses,
  type VendorFeaturedStatus,
  type VendorProductStatus,
  type VendorProductSummary,
  type VendorStockOption,
} from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  What the products page does with its list: the address of a filter, the
  value of the address and the rows after the seller changed a product.
  Types only come from the data helper, so no sample data reaches the browser.
*/

/**
  What the seller did to a product on this page: took it off the shelf
  (archived or deleted), changed its units and/or nominated it. Changes to one product add up.
*/
export type ProductChange = {
  removal?: "archived" | "deleted";
  options?: VendorStockOption[];
  featured_status?: VendorFeaturedStatus;
};
export type ProductChanges = Record<string, ProductChange>;

/** The filter row (build notes 5): "All" first, then Active, Draft and Archived. */
export const productFilters: (VendorProductStatus | null)[] = [null, "active", "draft", "archived"];

/** The status filter of the address; a value the API does not know is no filter. */
export function knownStatus(value: string): VendorProductStatus | null {
  return vendorProductStatuses.find((status) => status === value) ?? null;
}

/** The page of the address; anything that is not a positive number is page 1. */
export function pageOfAddress(value: string): number {
  const page = Number.parseInt(value, 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

/** The address of a filter, search or page. A new filter or search is page 1. */
export function productsHref(
  locale: Locale,
  filters: { status?: VendorProductStatus | null; q?: string; page?: number },
  scenario: string,
): string {
  const path = routes.vendor.products(locale, {
    status: filters.status ?? undefined,
    q: filters.q,
    page: filters.page,
  });
  // The development state switch has to survive a click on a filter.
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}

/** The product with its units and status changed, and the warnings that follow from them. */
function withStock(
  product: VendorProductSummary,
  status: VendorProductStatus,
  options: VendorStockOption[],
): VendorProductSummary {
  return { ...product, status, options, ...stockSummary(status, options) };
}

/**
  The list as the seller has changed it: archived, deleted, restocked and
  nominated rows, the filter counts and the four numbers above them. Each change
  takes the product's old flags away and adds the new ones, so the page
  never adds the whole store up.
*/
export function applyProductChanges(
  list: VendorProductList,
  changes: ProductChanges,
  status: VendorProductStatus | null,
): {
  items: VendorProductSummary[];
  counts: VendorProductList["counts"];
  shelf: ShelfFlags;
  total: number;
} {
  const counts = { ...list.counts };
  let shelf = list.shelf;
  let total = list.meta.total;
  const items: VendorProductSummary[] = [];

  for (const product of list.data) {
    const change = changes[product.id];
    if (!change) {
      items.push(product);
      continue;
    }
    shelf = shiftShelf(shelf, shelfFlags(product), -1);
    counts[product.status] -= 1;
    if (change.removal === "deleted") {
      counts.all -= 1;
      total -= 1;
      continue;
    }
    const now = withStock(
      { ...product, featured_status: change.featured_status ?? product.featured_status },
      change.removal === "archived" ? "archived" : product.status,
      change.options ?? product.options,
    );
    shelf = shiftShelf(shelf, shelfFlags(now), 1);
    counts[now.status] += 1;
    // An archived product leaves the Active and Draft filters.
    if (status && status !== now.status) total -= 1;
    else items.push(now);
  }

  return { items, counts, shelf, total };
}
