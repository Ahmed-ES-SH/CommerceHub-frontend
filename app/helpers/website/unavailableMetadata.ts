import type { Metadata } from "next";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/**
 * The metadata of a suspended store: the store's name in the title, and no
 * listing (build notes 15). The storefront and the product pages of such a
 * store answer with the same words.
 */
export function unavailableMetadata(locale: Locale, storeName: string): Metadata {
  const t = getTranslations(locale, "errorPages").storeUnavailable;
  return {
    title: formatMessage(t.metaTitle, { store: storeName }),
    description: t.metaDescription,
    robots: { index: false, follow: false },
  };
}
