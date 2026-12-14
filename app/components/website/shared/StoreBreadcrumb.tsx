import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";
import type { StoreRef } from "@/app/lib/global/catalogTypes";

type StoreBreadcrumbProps = {
  store: StoreRef;
  locale: Locale;
  /** On a product page: the product's name, shown as the current page. */
  productName?: string;
  /** The product design gives mobile shoppers only the store as a return path. */
  mobileStoreOnly?: boolean;
};

/*
  Where the shopper stands: the street, the store, and on a product page
  the product. Platform links on pavement are cobalt; the current page is
  plain Night Ink. Store and product names are vendor text, so <bdi>.
*/
export default function StoreBreadcrumb({ store, locale, productName, mobileStoreOnly = false }: StoreBreadcrumbProps) {
  const t = getTranslations(locale, "storefront").header;
  const link = "inline-flex min-h-11 items-center font-semibold text-awning-cobalt underline-offset-4 hover:underline";
  const separatorClass = cn("size-3.5 shrink-0 rtl:-scale-x-100", mobileStoreOnly && "max-sm:hidden");

  return (
    <nav aria-label={t.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li className={cn("flex items-center gap-2", mobileStoreOnly && productName && "max-sm:hidden")}>
          <Link href={routes.home(locale)} className={link}>
            {t.street}
          </Link>
          <ChevronRight aria-hidden="true" strokeWidth={2.25} className={separatorClass} />
        </li>
        {productName ? (
          <>
            <li className="flex items-center gap-2">
              <Link href={routes.store(locale, store.slug)} className={link}>
                <bdi>{store.name}</bdi>
              </Link>
              <ChevronRight aria-hidden="true" strokeWidth={2.25} className={separatorClass} />
            </li>
            <li aria-current="page" className={cn("font-semibold text-night-ink", mobileStoreOnly && "max-sm:hidden")}>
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
