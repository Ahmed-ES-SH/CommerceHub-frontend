import { Suspense } from "react";
import StoreProductGrid from "@/app/components/global/storeSections/StoreProductGrid";
import StoreFallbackProductGrid from "@/app/components/website/s/storeSlug/StoreFallbackProductGrid";
import StoreFilteredProductGrid from "@/app/components/website/s/storeSlug/StoreFilteredProductGrid";
import { storeSectionRegistry } from "@/app/components/global/storeSections/storeSectionRegistry";
import {
  isSectionType,
  storeSectionInputSchema,
  type StoreSectionType,
} from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StoreGridProps } from "@/app/lib/global/storeSections/storePageData";
import type { StorefrontSearchParams } from "@/app/lib/global/storeSections/storefrontSearchParams";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { getStorePageData } from "@/app/helpers/website/getStorePageData";

type StoreSectionsProps = {
  store: StoreCard;
  locale: Locale;
  /** The published sections; each one is checked again here and by the registry. */
  sections: unknown[];
  /** The page's search params, handed only to the grid inside its boundary. */
  searchParams: StorefrontSearchParams;
};

/** A section whose envelope and type both passed, so its props can be checked. */
type PublishedSection = { type: StoreSectionType; id: string; props: unknown };

/*
  The store's published landing page: each section in the vendor's order,
  through the section registry. A section with an unknown type or props
  that fail their schema is skipped, so one bad section never breaks the
  page. A page with a category grid but no product grid gets one after its
  last section, so a pressed tile has something to filter.
  The store's goods are read once here, and the product grid is handed in
  as a renderer, so the page's address is awaited only inside that grid's
  Suspense boundary and the rest of the page stays prerendered.
*/
export default async function StoreSections({ store, locale, sections, searchParams }: StoreSectionsProps) {
  const published = sections.flatMap((raw): PublishedSection[] => {
    const section = storeSectionInputSchema.safeParse(raw);
    if (!section.success || !isSectionType(section.data.type)) return [];
    return [{ type: section.data.type, id: section.data.id, props: section.data.props }];
  });
  const hasProductGrid = published.some((section) => section.type === "product_grid");
  const hasCategoryGrid = published.some((section) => section.type === "categories_grid");
  const pageData = await getStorePageData(store.slug);

  function renderGrid(grid: StoreGridProps) {
    return (
      <Suspense fallback={<StoreProductGrid {...grid} activeCategory={null} />}>
        <StoreFilteredProductGrid {...grid} searchParams={searchParams} />
      </Suspense>
    );
  }

  return (
    <div className="pb-section">
      {published.map((section) =>
        storeSectionRegistry[section.type].render(
          section.props,
          { store, locale, sectionId: section.id },
          { pageData, renderGrid },
        ),
      )}
      {hasCategoryGrid && !hasProductGrid && (
        <Suspense fallback={null}>
          <StoreFallbackProductGrid
            store={store}
            locale={locale}
            pageData={pageData}
            searchParams={searchParams}
          />
        </Suspense>
      )}
    </div>
  );
}
