import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/** The whole address of a shopfront, as it can be shared. Only in the browser, which knows the host. */
export function storeLink(locale: Locale, slug: string): string {
  return `${window.location.origin}${routes.store(locale, slug)}`;
}
