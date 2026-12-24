import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Where an order number leads from a seller page that shows sample data. A
  sample number can also be the number of a real order, so the link doesn't
  open an order: it searches the seller's real list for the number. Whoever
  connects such a page links to the order itself again.
*/
export function vendorOrderSearchHref(locale: Locale, orderNumber: string): string {
  return routes.vendor.orders(locale, { q: orderNumber });
}
