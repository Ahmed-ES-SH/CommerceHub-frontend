import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { ordersAddress, type OrderFilters } from "@/app/helpers/dashboard/vendorOrdersView";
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

/** The filters the address names. A status the API does not know is no filter. */
export function adminOrdersFilters(address: AdminAddress): AdminOrdersFilters {
  return { ...ordersAddress(address).filters, store: firstValue(address.store) || null };
}

/** The address of a filter set and page. A new filter is page 1. */
export function adminOrdersHref(
  locale: Locale,
  filters: AdminOrdersFilters,
  scenario: string,
  page = 1,
): string {
  const path = routes.admin.orders(locale, {
    store: filters.store ?? undefined,
    status: filters.status ?? undefined,
    payment: filters.payment ?? undefined,
    delivery: filters.delivery ?? undefined,
    page,
  });
  return withScenario(path, scenario);
}
