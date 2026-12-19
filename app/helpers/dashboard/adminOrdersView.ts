import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import {
  ordersAddress,
  type OrderFilters,
  type OrderSort,
} from "@/app/helpers/dashboard/vendorOrdersView";
import { firstValue } from "@/app/helpers/global/firstValue";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The seller's three order filters, and the store by its web address. */
export type AdminOrdersFilters = OrderFilters & { store: string | null };

export const NO_ORDER_FILTERS: AdminOrdersFilters = {
  store: null,
  status: null,
  payment: null,
  delivery: null,
};

/** The number of orders takes the focus when "Clear filters" goes away with its message. */
export const ORDERS_COUNT_ID = "admin-orders-count";

export type AdminOrdersAddress = {
  filters: AdminOrdersFilters;
  q: string;
  sort: OrderSort | null;
  page: number;
};

export type AdminOrdersHrefOptions = {
  filters: AdminOrdersFilters;
  q?: string;
  sort?: OrderSort | null;
  page?: number;
  scenario?: string;
};

/** The filters the address names. A status the API does not know is no filter. */
function adminOrdersFilters(address: AdminAddress): AdminOrdersFilters {
  return { ...ordersAddress(address).filters, store: firstValue(address.store) || null };
}

/** The filters, search word, sort and page the address names. */
export function adminOrdersAddress(address: AdminAddress): AdminOrdersAddress {
  const parsed = ordersAddress(address);
  return { ...parsed, filters: adminOrdersFilters(address) };
}

/** The address of a filter set and page. A new filter is page 1. */
export function adminOrdersHref(
  locale: Locale,
  options: AdminOrdersHrefOptions,
): string {
  const path = routes.admin.orders(locale, {
    store: options.filters.store ?? undefined,
    status: options.filters.status ?? undefined,
    payment: options.filters.payment ?? undefined,
    delivery: options.filters.delivery ?? undefined,
    q: options.q?.trim() || undefined,
    sort: options.sort ?? undefined,
    page: options.page && options.page > 1 ? options.page : undefined,
  });
  return withScenario(path, options.scenario ?? "normal");
}

type OrderSortLink = {
  href: string;
  direction: "asc" | "desc" | "none";
  next: "asc" | "desc";
};

export type AdminOrderSortLinks = { order: OrderSortLink; total: OrderSortLink };

/** The Order and Total header links for the chosen sort; the list starts at page 1. */
export function adminOrderSortLinks(
  locale: Locale,
  options: AdminOrdersHrefOptions,
): AdminOrderSortLinks {
  const hrefFor = (sort: OrderSort | null) =>
    adminOrdersHref(locale, { ...options, sort, page: 1 });

  if (options.sort === "oldest") {
    return {
      order: { href: hrefFor(null), direction: "asc", next: "desc" },
      total: { href: hrefFor("highest"), direction: "none", next: "desc" },
    };
  }
  if (options.sort === "highest") {
    return {
      order: { href: hrefFor(null), direction: "none", next: "desc" },
      total: { href: hrefFor("lowest"), direction: "desc", next: "asc" },
    };
  }
  if (options.sort === "lowest") {
    return {
      order: { href: hrefFor(null), direction: "none", next: "desc" },
      total: { href: hrefFor("highest"), direction: "asc", next: "desc" },
    };
  }
  return {
    order: { href: hrefFor("oldest"), direction: "desc", next: "asc" },
    total: { href: hrefFor("highest"), direction: "none", next: "desc" },
  };
}

/** How many filters are on, for the phones' "Filters" button. */
export function activeAdminFilterCount(filters: AdminOrdersFilters): number {
  return Object.values(filters).filter((value) => value !== null).length;
}
