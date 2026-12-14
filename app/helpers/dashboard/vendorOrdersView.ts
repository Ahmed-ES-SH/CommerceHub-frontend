import { firstValue } from "@/app/helpers/global/firstValue";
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

export const filterOptions = {
  status: orderStatuses,
  payment: paymentStatuses,
  delivery: fulfillmentStatuses,
} as const;

export type FilterName = keyof OrderFilters;

type Params = Record<string, string | string[] | undefined>;

/** The value of the address, when it names one the API knows; otherwise no filter. */
function known<T extends string>(value: string, allowed: readonly T[]): T | null {
  return allowed.find((item) => item === value) ?? null;
}

/** The filters and the page the address names. */
export function ordersAddress(params: Params): { filters: OrderFilters; page: number } {
  const page = Number.parseInt(firstValue(params.page), 10);
  return {
    filters: {
      status: known(firstValue(params.status), orderStatuses),
      payment: known(firstValue(params.payment), paymentStatuses),
      delivery: known(firstValue(params.delivery), fulfillmentStatuses),
    },
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/** The address of a filter set and page. The development state switch survives the click. */
export function ordersHref(
  locale: Locale,
  filters: OrderFilters,
  page: number,
  scenario: string,
): string {
  const path = routes.vendor.orders(locale, {
    status: filters.status ?? undefined,
    payment: filters.payment ?? undefined,
    delivery: filters.delivery ?? undefined,
    page,
  });
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}

/** How many filters are on, for the phones' "Filters" button. */
export function activeFilterCount(filters: OrderFilters): number {
  return Object.values(filters).filter((value) => value !== null).length;
}
