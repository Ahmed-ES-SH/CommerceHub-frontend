import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";
import type { StoreRef } from "@/app/lib/website/types";

type StoreBreadcrumbProps = {
  store: StoreRef;
  locale: Locale;
  /** On a product page: the product's name, shown as the current page. */
  productName?: string;
};

// Points along the reading direction, so it flips in Arabic.
const separator = <ChevronRight aria-hidden="true" strokeWidth={2.25} className="size-3.5 shrink-0 rtl:-scale-x-100" />;

/*
  Where the shopper stands: the street, the store, and on a product page
  the product. Platform links on pavement are cobalt; the current page is
  plain Night Ink. Store and product names are vendor text, so <bdi>.
*/
export default function StoreBreadcrumb({ store, locale, productName }: StoreBreadcrumbProps) {
  const t = getTranslations(locale, "storefront").header;
  const link = "font-semibold text-awning-cobalt underline-offset-4 hover:underline";

  return (
    <nav aria-label={t.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li className="flex items-center gap-2">
          <Link href={routes.home(locale)} className={link}>
            {t.street}
          </Link>
          {separator}
        </li>
        {productName ? (
          <>
            <li className="flex items-center gap-2">
              <Link href={routes.store(locale, store.slug)} className={link}>
                <bdi>{store.name}</bdi>
              </Link>
              {separator}
            </li>
            <li aria-current="page" className="font-semibold text-night-ink">
              <bdi>{productName}</bdi>
            </li>
          </>
        ) : (
          <li aria-current="page" className="font-semibold text-night-ink">
            <bdi>{store.name}</bdi>
          </li>
        )}
      </ol>
    </nav>
  );
}
