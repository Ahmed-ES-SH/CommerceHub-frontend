"use client";

import VendorStoreBag from "@/app/components/vendorDashboard/shared/VendorStoreBag";
import VendorStoreDirectory from "@/app/components/vendorDashboard/shared/VendorStoreDirectory";
import StoreThemeFront from "@/app/components/vendorDashboard/vendor/theme/StoreThemeFront";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeThemeTitleClass } from "@/app/lib/dashboard/storeThemeStyles";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";
import { cn } from "@/app/lib/global/utils";

/*
  The shopfront, the bag and the directory row in the chosen look (build
  notes 19). A phone keeps only the shopfront, under the top bar while the
  page scrolls; its ground hides what passes behind it.
*/
export default function StoreThemeShopfront({
  store,
  products,
}: {
  store: StoreCard;
  products: ProductCard[];
}) {
  const t = useTranslation("storeTheme.shopfront");
  const counts = useTranslation("common.store.products");
  const locale = useLocale();
  const { face, bag, primary_color: color } = store.theme;
  const tile = "flex min-w-0 flex-col gap-4 rounded-xl bg-ink-raised p-4";
  const label = "text-[0.85rem] font-semibold text-ink-haze";

  return (
    <section
      aria-labelledby="theme-shopfront-title"
      className="flex min-w-0 flex-col gap-6 max-md:sticky max-md:top-16 max-md:z-20 max-md:bg-pavement max-md:py-2 md:rounded-2xl md:bg-night-ink md:p-6 md:text-canvas-white xl:col-start-2 xl:row-start-1"
    >
      <h2 id="theme-shopfront-title" className={cn(storeThemeTitleClass, "max-md:sr-only")}>
        {t.title}
      </h2>
      <StoreThemeFront store={store} products={products} />
      <div className="grid grid-cols-[180px_minmax(0,1fr)] gap-4 max-md:hidden">
        <div className={tile}>
          <span className={label}>{t.bag}</span>
          <div className="pt-8">
            <VendorStoreBag name={store.name} color={color} face={face} handle={bag.handle} />
          </div>
        </div>
        <div className={tile}>
          <span className={label}>{t.directory}</span>
          <div className="my-auto rounded-xl bg-canvas-white p-3 text-night-ink">
            <VendorStoreDirectory
              name={store.name}
              description={store.description}
              face={face}
              initials={store.initials}
              logoUrl={store.logo?.urls ?? null}
              products={formatPlural(counts, store.product_count, locale)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
