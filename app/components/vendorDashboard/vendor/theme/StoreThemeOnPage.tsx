"use client";

import ProductCard from "@/app/components/global/ProductCard";
import StoreHeading from "@/app/components/global/StoreHeading";
import StoreThemeNewsletter from "@/app/components/vendorDashboard/vendor/theme/StoreThemeNewsletter";
import type { StoreThemePage } from "@/app/helpers/dashboard/getStoreTheme";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeThemePanelClass, storeThemeTitleClass } from "@/app/lib/dashboard/storeThemeStyles";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  Three pieces of the store's page in the chosen look (build notes 19), with
  the store's own product and texts; the headings are a step smaller than on
  the page, to fit. They are pictures of the page, so their links and buttons
  do nothing.
*/
export default function StoreThemeOnPage({
  locale,
  page,
  store,
}: {
  locale: Locale;
  page: StoreThemePage;
  /** The store in the chosen look. */
  store: StoreCard;
}) {
  const t = useTranslation("storeTheme.page");
  const product = page.products[0];
  const column = "flex min-w-0 flex-col gap-3";
  const label = "m-0 font-bold text-night-ink";

  return (
    <section aria-labelledby="theme-page-title" className={cn(storeThemePanelClass, "xl:col-span-2")}>
      <h2 id="theme-page-title" className={storeThemeTitleClass}>
        {t.title}
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        <div className={column}>
          <p className={label}>{t.product}</p>
          {product ? (
            <div inert>
              <ProductCard product={{ ...product, store }} locale={locale} className="max-w-[280px]" />
            </div>
          ) : (
            <p className="m-0 rounded-xl border border-dashed border-dusk-ink p-4 text-[0.95rem] text-dusk-ink">
              {t.noProduct}
            </p>
          )}
        </div>
        <div className={column}>
          <p className={label}>{t.headings}</p>
          <div inert className="flex flex-1 items-center rounded-xl bg-pavement p-5">
            <StoreHeading store={store} size="bannerMedium" className="min-w-0 break-words">
              {page.heading ?? t.headingSample}
            </StoreHeading>
          </div>
        </div>
        <div className={column}>
          <p className={label}>{t.newsletter}</p>
          <StoreThemeNewsletter store={store} texts={page.newsletter ?? t.newsletterSample} />
        </div>
      </div>
    </section>
  );
}
