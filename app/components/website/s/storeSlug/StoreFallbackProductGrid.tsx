import StoreProductGrid from "@/app/components/global/storeSections/StoreProductGrid";
import StoreSectionHead from "@/app/components/global/storeSections/StoreSectionHead";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { categoryFromQuery, getStoreCategories } from "@/app/helpers/website/getStoreCategories";
import { getStoreProducts } from "@/app/helpers/website/getStoreProducts";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StorefrontSearchParams } from "@/app/lib/global/storeSections/storefrontSearchParams";

type StoreFallbackProductGridProps = {
  store: StoreCard;
  locale: Locale;
  searchParams: StorefrontSearchParams;
};

/*
  Some pages have a category grid but no product grid section. A pressed
  tile then needs a grid to filter, so the page adds one after its last
  section. It appears once the address carries `?category=`; a value the
  store does not sell in shows every product, as the product grid section
  does. Without one it renders nothing and the page looks unchanged.
*/
export default async function StoreFallbackProductGrid({
  store,
  locale,
  searchParams,
}: StoreFallbackProductGridProps) {
  const query = await searchParams;
  if (typeof query.category !== "string") return null;

  const [all, categories] = await Promise.all([getStoreProducts(store.slug), getStoreCategories(store.slug)]);
  const category = categoryFromQuery(categories, query.category);
  const products = all?.data ?? [];
  if (!products.length) return null;

  const headingId = "store-products-fallback-heading";
  return (
    <section aria-labelledby={headingId} data-store-products-grid className="pt-28 max-sm:pt-21">
      <div className="site-wrap" style={storeThemeStyle(store.theme)}>
        <StoreSectionHead
          store={store}
          id={headingId}
          heading={getTranslations(locale, "storefront").grid.productsHeading}
          lede={null}
          focusable
        />
        <StoreProductGrid
          products={products}
          categories={categories}
          locale={locale}
          store={store}
          activeCategory={category?.slug ?? null}
          showFilter={categories.length > 1}
        />
      </div>
    </section>
  );
}
