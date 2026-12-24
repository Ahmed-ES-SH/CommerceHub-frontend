import { firstValue } from "@/app/helpers/global/firstValue";
import { ORDER_SEARCH_MAX_LENGTH, searchText } from "@/app/helpers/global/searchText";
import type { Locale } from "@/app/lib/global/locales";
import {
  fulfillmentStatuses,
  orderStatuses,
  paymentStatuses,
  type FulfillmentStatus,
  type OrderStatus,
  type PaymentStatus,
} from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/*
  What the orders list reads from its address (build notes 7): the three
  filters and the page, and the address a filter or a page is. A value the
  API does not know is no filter, and a page that is not a number is page 1.
*/

export type OrderFilters = {
  status: OrderStatus | null;
  payment: PaymentStatus | null;
  delivery: FulfillmentStatus | null;
};

export const NO_FILTERS: OrderFilters = { status: null, payment: null, delivery: null };

export const filterOptions = {
  status: orderStatuses,
  payment: paymentStatuses,
  delivery: fulfillmentStatuses,
} as const;

export type FilterName = keyof OrderFilters;

export const orderSorts = ["oldest", "highest", "lowest"] as const;
export type OrderSort = (typeof orderSorts)[number];

export type OrdersAddress = {
  filters: OrderFilters;
  q: string;
  /** The chosen sort; null is the default, newest first. */
  sort: OrderSort | null;
  page: number;
};

export type OrdersHrefOptions = {
  filters: OrderFilters;
  q?: string;
  sort?: OrderSort | null;
  page?: number;
};

type Params = Record<string, string | string[] | undefined>;

/** The value of the address, when it names one the API knows; otherwise no filter. */
function known<T extends string>(value: string, allowed: readonly T[]): T | null {
  return allowed.find((item) => item === value) ?? null;
}

/** The filters, the search word, the sort and the page the address names. */
export function ordersAddress(params: Params): OrdersAddress {
  const page = Number.parseInt(firstValue(params.page), 10);
  return {
    filters: {
      status: known(firstValue(params.status), orderStatuses),
      payment: known(firstValue(params.payment), paymentStatuses),
      delivery: known(firstValue(params.delivery), fulfillmentStatuses),
    },
    q: firstValue(params.q).trim(),
    sort: known(firstValue(params.sort), orderSorts),
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };
}

/** An address as the query of the seller's and the admin's order list. */
export function orderListQuery({ filters, q, sort, page }: OrdersAddress, perPage: number): URLSearchParams {
  const query = new URLSearchParams({ page: String(page), per_page: String(perPage) });
  if (filters.status) query.set("status", filters.status);
  if (filters.payment) query.set("payment_status", filters.payment);
  if (filters.delivery) query.set("fulfillment_status", filters.delivery);
  if (sort) query.set("sort", sort);
  const search = searchText(q, ORDER_SEARCH_MAX_LENGTH);
  if (search) query.set("q", search);
  return query;
}

/** The address of a list state. Filters that are off and the default sort stay out. */
export function ordersHref(locale: Locale, options: OrdersHrefOptions): string {
  return routes.vendor.orders(locale, {
    status: options.filters.status ?? undefined,
    payment: options.filters.payment ?? undefined,
    delivery: options.filters.delivery ?? undefined,
    q: options.q?.trim() || undefined,
    sort: options.sort ?? undefined,
    page: options.page,
  });
}

type OrderSortLink = {
  href: string;
  direction: "asc" | "desc" | "none";
  next: "asc" | "desc";
};

export type OrderSortLinks = { order: OrderSortLink; total: OrderSortLink };

/** The Order and Total header links for the chosen sort; the list starts at page 1. */
export function orderSortLinks(
  locale: Locale,
  options: OrdersHrefOptions,
): OrderSortLinks {
  const hrefFor = (sort: OrderSort | null) =>
    ordersHref(locale, { filters: options.filters, q: options.q, sort });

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
export function activeFilterCount(filters: OrderFilters): number {
  return Object.values(filters).filter((value) => value !== null).length;
}
