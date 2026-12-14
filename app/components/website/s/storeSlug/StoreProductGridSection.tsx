import { Suspense } from "react";
import StoreFilteredProductGrid from "@/app/components/website/s/storeSlug/StoreFilteredProductGrid";
import StoreProductGrid from "@/app/components/website/s/storeSlug/StoreProductGrid";
import StoreSectionHead from "@/app/components/website/s/storeSlug/StoreSectionHead";
import type { SectionContext } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { getStoreCategories } from "@/app/helpers/website/getStoreCategories";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import type { ProductGridSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StorefrontSearchParams } from "@/app/lib/global/storeSections/storefrontSearchParams";

type StoreProductGridSectionProps = SectionContext & {
  data: ProductGridSectionProps;
  searchParams: StorefrontSearchParams;
};

/*
  Product grid: every product of the store as product cards, with a
  category filter when the vendor turned it on and the store sells in more
  than one category. Categories follow the platform tree's order. The
  active category comes from `?category=` inside a Suspense boundary, so
  the category tiles, the back button and a shared address all agree.
*/
export default async function StoreProductGridSection({
  store,
  locale,
  sectionId,
  data,
  searchParams,
}: StoreProductGridSectionProps) {
  const [all, categories] = await Promise.all([getStoreProducts(store.slug), getStoreCategories(store.slug)]);
  const products = all?.data ?? [];
  if (!products.length) return null;

  const headingId = `${sectionId}-heading`;
  const showFilter = data.show_filter && categories.length > 1;

  return (
    <section
      aria-labelledby={headingId}
      data-store-products-grid
      className="pt-28 first:pt-16 max-sm:pt-21 max-sm:first:pt-12"
    >
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <StoreSectionHead store={store} id={headingId} heading={data.heading} lede={data.lede} focusable />
        <Suspense
          fallback={
            <StoreProductGrid
              products={products}
              categories={categories}
              locale={locale}
              store={store}
              activeCategory={null}
              showFilter={showFilter}
            />
          }
        >
          <StoreFilteredProductGrid
            products={products}
            categories={categories}
            locale={locale}
            store={store}
            showFilter={showFilter}
            searchParams={searchParams}
          />
        </Suspense>
      </div>
    </section>
  );
}
