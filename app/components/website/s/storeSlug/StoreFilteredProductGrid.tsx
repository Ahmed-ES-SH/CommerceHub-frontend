import StoreProductGrid from "@/app/components/global/storeSections/StoreProductGrid";
import { categoryFromQuery } from "@/app/helpers/website/getStoreCategories";
import type { StoreGridProps } from "@/app/lib/global/storeSections/storePageData";
import type { StorefrontSearchParams } from "@/app/lib/global/storeSections/storefrontSearchParams";

type StoreFilteredProductGridProps = StoreGridProps & { searchParams: StorefrontSearchParams };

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
