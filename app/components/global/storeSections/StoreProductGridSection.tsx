import type { ReactNode } from "react";
import StoreSectionHead from "@/app/components/global/storeSections/StoreSectionHead";
import type { SectionContext } from "@/app/components/global/storeSections/storeSectionRegistry";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { ProductGridSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StoreGridProps, StorePageData } from "@/app/lib/global/storeSections/storePageData";

type StoreProductGridSectionProps = SectionContext & {
  data: ProductGridSectionProps;
  pageData: StorePageData;
  /** Draws the grid; the caller owns how the address reaches it. */
  renderGrid: (props: StoreGridProps) => ReactNode;
};

/*
  Product grid: every product of the store as product cards, with a
  category filter when the vendor turned it on and the store sells in more
  than one category. Categories follow the platform tree's order.
  The grid itself comes from `renderGrid`, because the category comes from
  `?category=` and only the storefront page may wait for the address.
*/
export default function StoreProductGridSection({
  store,
  locale,
  sectionId,
  data,
  pageData,
  renderGrid,
}: StoreProductGridSectionProps) {
  const { products, categories } = pageData;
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
        {renderGrid({ products, categories, locale, store, showFilter })}
      </div>
    </section>
  );
}
