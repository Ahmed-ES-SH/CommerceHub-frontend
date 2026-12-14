import { Suspense } from "react";
import StoreFallbackProductGrid from "@/app/components/website/s/storeSlug/StoreFallbackProductGrid";
import { isSectionType, storeSectionRegistry } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import { storeSectionInputSchema, type StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StorefrontSearchParams } from "@/app/lib/global/storeSections/storefrontSearchParams";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type StoreSectionsProps = {
  store: StoreCard;
  locale: Locale;
  /** The published sections as the API sent them, unchecked. */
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
*/
export default function StoreSections({ store, locale, sections, searchParams }: StoreSectionsProps) {
  const published = sections.flatMap((raw): PublishedSection[] => {
    const section = storeSectionInputSchema.safeParse(raw);
    if (!section.success || !isSectionType(section.data.type)) return [];
    return [{ type: section.data.type, id: section.data.id, props: section.data.props }];
  });
  const hasProductGrid = published.some((section) => section.type === "product_grid");
  const hasCategoryGrid = published.some((section) => section.type === "categories_grid");

  return (
    <div className="pb-28 max-sm:pb-21">
      {published.map((section) =>
        storeSectionRegistry[section.type].render(
          section.props,
          { store, locale, sectionId: section.id },
          searchParams,
        ),
      )}
      {hasCategoryGrid && !hasProductGrid && (
        <Suspense fallback={null}>
          <StoreFallbackProductGrid store={store} locale={locale} searchParams={searchParams} />
        </Suspense>
      )}
    </div>
  );
}
