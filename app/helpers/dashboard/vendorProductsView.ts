import type { VendorProductList } from "@/app/helpers/dashboard/getVendorProducts";
import type { ProductSort } from "@/app/helpers/dashboard/vendorProductSort";
import { stockSummary } from "@/app/helpers/dashboard/vendorStock";
import type {
  VendorFeaturedStatus,
  VendorProductStatus,
  VendorProductSummary,
  VendorStockOption,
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

export const productStatusFilters = [
  "active",
  "low_stock",
  "sold_out",
  "draft",
  "archived",
] as const;

export type ProductListStatus = (typeof productStatusFilters)[number];

export type ProductCounts = Record<VendorProductStatus | "all" | "low_stock" | "sold_out", number>;

/** The filter row: "All" first, then every status and stock warning. */
export const productFilters: (ProductListStatus | null)[] = [null, ...productStatusFilters];

/** The status filter of the address; a value the API does not know is no filter. */
export function knownStatus(value: string): ProductListStatus | null {
  return productStatusFilters.find((status) => status === value) ?? null;
}

/** The page of the address; anything that is not a positive number is page 1. */
export function pageOfAddress(value: string): number {
  const page = Number.parseInt(value, 10);
  return Number.isFinite(page) && page > 0 ? page : 1;
}

/** The address of a filter, search, sort or page. A new one of these is page 1. */
export function productsHref(
  locale: Locale,
  filters: {
    status?: ProductListStatus | null;
    q?: string;
    sort?: ProductSort | null;
    page?: number;
  },
  scenario: string,
): string {
  const path = routes.vendor.products(locale, {
    status: filters.status ?? undefined,
    q: filters.q,
    sort: filters.sort ?? undefined,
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

function inFilter(product: VendorProductSummary, status: ProductListStatus | null): boolean {
  if (!status) return true;
  // Stock warnings stay in the page until the next visit; only counts move.
  if (status === "low_stock" || status === "sold_out") return product.status !== "archived";
  return product.status === status;
}

/**
  The list as the seller has changed it: archived, deleted, restocked and
  nominated rows and the filter counts. Each change takes the product's old
  flags away and adds the new ones, so the page never adds the whole store up.
*/
export function applyProductChanges(
  list: VendorProductList,
  changes: ProductChanges,
  status: ProductListStatus | null,
): {
  items: VendorProductSummary[];
  counts: ProductCounts;
  total: number;
} {
  const counts = { ...list.counts };
  let total = list.meta.total;
  const items: VendorProductSummary[] = [];

  const warnings = (product: VendorProductSummary): ("low_stock" | "sold_out")[] => {
    const flags: ("low_stock" | "sold_out")[] = [];
    if (product.low_stock) flags.push("low_stock");
    if (product.sold_out) flags.push("sold_out");
    return flags;
  };

  for (const product of list.data) {
    const change = changes[product.id];
    if (!change) {
      items.push(product);
      continue;
    }
    counts[product.status] -= 1;
    for (const warning of warnings(product)) counts[warning] -= 1;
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
    counts[now.status] += 1;
    for (const warning of warnings(now)) counts[warning] += 1;
    if (!inFilter(now, status)) total -= 1;
    else items.push(now);
  }

  return { items, counts, total };
}
