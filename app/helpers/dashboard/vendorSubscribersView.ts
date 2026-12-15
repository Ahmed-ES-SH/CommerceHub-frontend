import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The address of a page. The development state switch survives the click. */
export function subscribersHref(locale: Locale, page: number, scenario: string): string {
  const path = routes.vendor.subscribers(locale, page);
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}
