import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import type { Locale } from "@/app/lib/global/locales";

/*
  Where a store's name leads from a page that shows sample data (plan 06, D2).
  Sample store ids are also real ids, so the link doesn't open a store: it
  searches the real list by web address, where an invented store finds nothing.
  Whoever connects such a page links to the store itself again.
*/
export function sampleStoreHref(locale: Locale, slug: string, scenario: string): string {
  return storesHref(locale, { q: slug }, scenario);
}
