import type { Locale } from "@/app/lib/global/locales";
import type { SessionStore } from "@/app/lib/global/me";
import { routes } from "@/app/lib/global/routes";

/** The id of a store that only the sample Create store form made. Real ids start at 1. */
export const SAMPLE_STORE_ID = 0;

/**
 * Where a seller finds their store: the seller dashboard. The API does not
 * know a sample store, so the dashboard would answer "Page not found" for it;
 * Account settings shows that it waits for review.
 *
 * SWAP POINT: goes away when Create store sends the store to the API.
 */
export function sellerHome(locale: Locale, store: SessionStore): string {
  return store.id === SAMPLE_STORE_ID ? routes.account(locale) : routes.vendor.overview(locale);
}
