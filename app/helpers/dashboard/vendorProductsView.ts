import type { ProductSort } from "@/app/helpers/dashboard/vendorProductSort";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The filters of the products page: the values the address may hold, and the
  address of each of them.
*/

export const productStatusFilters = [
  "active",
  "low_stock",
  "sold_out",
  "draft",
  "archived",
] as const;

export type ProductListStatus = (typeof productStatusFilters)[number];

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
): string {
  return routes.vendor.products(locale, {
    status: filters.status ?? undefined,
    q: filters.q,
    sort: filters.sort ?? undefined,
    page: filters.page,
  });
}
