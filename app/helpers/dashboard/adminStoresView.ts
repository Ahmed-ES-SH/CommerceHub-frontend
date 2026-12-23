import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

const STORE_SORTS = ["name", "name-desc", "change", "change-desc"] as const;

export type StoreSort = (typeof STORE_SORTS)[number];
export type StoreSortKey = "name" | "change";

/** A sort the address does not name is the default order. */
export function storeSort(value: string | string[] | undefined): StoreSort | null {
  const text = Array.isArray(value) ? value[0] : value;
  return STORE_SORTS.find((sort) => sort === text) ?? null;
}

export function storeSortDirection(sort: StoreSort | null, key: StoreSortKey): "asc" | "desc" | "none" {
  if (sort === key) return "asc";
  if (sort === `${key}-desc`) return "desc";
  return "none";
}

/** The first press orders ascending, the next descending. */
export function nextStoreSort(sort: StoreSort | null, key: StoreSortKey): StoreSort {
  return storeSortDirection(sort, key) === "asc" ? `${key}-desc` : key;
}

/** An address with the development state switch (?mock=) kept, so a click does not lose the sample state. */
export function withScenario(path: string, scenario: string): string {
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}

/**
  The address of a filter, search or page. A new filter or search is page 1.
  `scenario` is the ?mock= state of a sample page that links to the stores.
*/
export function storesHref(
  locale: Locale,
  filters: { status?: StoreStatus | null; q?: string; sort?: StoreSort | null; page?: number },
  scenario = "normal",
): string {
  const path = routes.admin.stores(locale, {
    status: filters.status ?? undefined,
    q: filters.q,
    sort: filters.sort ?? undefined,
    page: filters.page,
  });
  return withScenario(path, scenario);
}
