"use client";

import VendorStoreBag from "@/app/components/vendorDashboard/shared/VendorStoreBag";
import VendorStoreDirectory from "@/app/components/vendorDashboard/shared/VendorStoreDirectory";
import StoreThemeFront from "@/app/components/vendorDashboard/vendor/theme/StoreThemeFront";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { ownHeroPhoto } from "@/app/helpers/global/ownHeroPhoto";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeThemeTitleClass } from "@/app/lib/dashboard/storeThemeStyles";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";
import { cn } from "@/app/lib/global/utils";

/*
  The shopfront, the bag and the directory row in the chosen look (build
  notes 19). On a phone the panel gives way to its parts: the shopfront stays
  under the top bar while the page scrolls, its ground hiding what passes
  behind it, and the directory row scrolls with the page.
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
  const photo = ownHeroPhoto(store);
  const tile = "flex min-w-0 flex-col gap-3 rounded-xl bg-ink-raised p-4 max-md:bg-night-ink";
  const label = "text-[0.85rem] font-semibold text-ink-haze";

  return (
    <section
      aria-labelledby="theme-shopfront-title"
      className="flex min-w-0 flex-col gap-5 max-md:contents md:rounded-2xl md:bg-night-ink md:p-6 md:text-canvas-white xl:col-start-2 xl:row-start-1"
    >
      <h2 id="theme-shopfront-title" className={cn(storeThemeTitleClass, "max-md:sr-only")}>
        {t.title}
      </h2>
      <div className="max-md:sticky max-md:top-16 max-md:z-20 max-md:-mb-2 max-md:bg-pavement max-md:py-2">
        <StoreThemeFront store={store} photo={photo} products={products} locale={locale} />
      </div>
      <div className="grid gap-4 md:grid-cols-[auto_minmax(0,1fr)]">
        <div className={cn(tile, "max-md:hidden")}>
          <span className={label}>{t.bag}</span>
          <VendorStoreBag name={store.name} color={color} face={face} handle={bag.handle} />
        </div>
        <div className={tile}>
          <span className={label}>{t.directory}</span>
          <div className="my-auto">
            <VendorStoreDirectory
              name={store.name}
              description={store.description}
              color={color}
              face={face}
              photo={photo}
              logoUrl={store.logo?.urls ?? null}
              category={store.category}
              products={formatPlural(counts, store.product_count, locale)}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
