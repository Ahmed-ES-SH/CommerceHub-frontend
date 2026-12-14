import StoreProductGrid from "@/app/components/website/s/storeSlug/StoreProductGrid";
import { categoryFromQuery, type StoreCategory } from "@/app/helpers/website/getStoreCategories";
import type { ProductCard, StoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StorefrontSearchParams } from "@/app/lib/global/storeSections/storefrontSearchParams";

type StoreFilteredProductGridProps = {
  products: ProductCard[];
  categories: StoreCategory[];
  locale: Locale;
  store: StoreRef;
  showFilter: boolean;
  searchParams: StorefrontSearchParams;
};

/*
  Reads `?category=` inside its Suspense boundary, so the storefront's
  static shell stays prerendered. A category the store does not sell in
  shows everything, as does a missing or repeated value.
*/
export default async function StoreFilteredProductGrid({
  products,
  categories,
  locale,
  store,
  showFilter,
  searchParams,
}: StoreFilteredProductGridProps) {
  const query = await searchParams;
  const active = categoryFromQuery(categories, query.category);

  return (
    <StoreProductGrid
      products={products}
      categories={categories}
      locale={locale}
      store={store}
      activeCategory={active?.slug ?? null}
      showFilter={showFilter}
    />
  );
}
