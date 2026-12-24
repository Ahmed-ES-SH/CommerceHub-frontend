import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The status filters of My orders, in the order they show in the row. */
export const myOrdersStatusFilters = ["on-the-way", "delivered", "closed", "waiting"] as const;

export type MyOrdersStatusFilter = (typeof myOrdersStatusFilters)[number];
export type MyOrdersFilter = "all" | MyOrdersStatusFilter;

export type MyOrdersFilterCounts = Record<MyOrdersFilter, number>;

export type MyOrdersAddress = {
  status: MyOrdersFilter;
  q: string;
  page: number;
};

/** The `?status=` value; anything unknown means every order. */
export function parseMyOrdersStatus(value: string | undefined): MyOrdersFilter {
  return value && (myOrdersStatusFilters as readonly string[]).includes(value)
    ? (value as MyOrdersStatusFilter)
    : "all";
}

/** Builds a My orders address. The status and the search live in the address. */
export function myOrdersHref(
  locale: Locale,
  options: {
    status?: MyOrdersFilter;
    q?: string;
    page?: number;
  } = {},
): string {
  const params = new URLSearchParams();
  if (options.status && options.status !== "all") params.set("status", options.status);
  const query = options.q?.trim();
  if (query) params.set("q", query);
  if (options.page && options.page > 1) params.set("page", String(options.page));
  const search = params.toString();
  return search ? `${routes.myOrders(locale)}?${search}` : routes.myOrders(locale);
}

/** Reads the list's address parts into the shape the screen hands down. */
export function readMyOrdersAddress(values: {
  status: string;
  q: string;
  page: number;
}): MyOrdersAddress {
  return {
    status: parseMyOrdersStatus(values.status),
    q: values.q.trim(),
    page: values.page,
  };
}
