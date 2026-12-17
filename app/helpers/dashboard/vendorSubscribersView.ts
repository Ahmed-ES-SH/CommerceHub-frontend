import { pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { firstValue } from "@/app/helpers/global/firstValue";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  What the subscribers list reads from its address (build notes 21): the
  search word and the page. A page that is not a number is page 1.
*/

export type SubscribersAddress = { q: string; page: number };

export function subscribersAddress(
  params: Record<string, string | string[] | undefined>,
): SubscribersAddress {
  return { q: firstValue(params.q).trim(), page: pageOfAddress(firstValue(params.page)) };
}

/** The address of a search or page. The development state switch survives the click. */
export function subscribersHref(
  locale: Locale,
  options: { q?: string; page?: number },
  scenario: string,
): string {
  const path = routes.vendor.subscribers(locale, {
    q: options.q?.trim() || undefined,
    page: options.page,
  });
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}
