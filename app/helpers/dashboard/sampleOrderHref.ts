import { adminOrdersHref, NO_ORDER_FILTERS } from "@/app/helpers/dashboard/adminOrdersView";
import type { Locale } from "@/app/lib/global/locales";

/*
  Where an order number leads from a page that shows sample data. A sample
  number can also be a real one, so the link doesn't open an order: it searches
  the real list, where an invented number finds nothing. Whoever connects such
  a page links to the order itself again.
*/
export function sampleOrderHref(locale: Locale, orderNumber: string): string {
  return adminOrdersHref(locale, { filters: NO_ORDER_FILTERS, q: orderNumber });
}
