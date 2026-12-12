import { isSectionType, storeSectionRegistry } from "@/app/components/website/s/storeSlug/storeSectionRegistry";
import { parseSectionInput } from "@/app/components/website/s/storeSlug/storeSectionSchemas";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreCard } from "@/app/lib/website/types";

type StoreSectionsProps = {
  store: StoreCard;
  locale: Locale;
  /** The published sections as the API sent them, unchecked. */
  sections: unknown[];
};

/*
  The store's published landing page: each section in the vendor's order,
  through the section registry. A section with an unknown type or props
  that fail their check is skipped, so one bad section never breaks the page.
*/
export default function StoreSections({ store, locale, sections }: StoreSectionsProps) {
  return (
    <div className="pb-28 max-sm:pb-21">
      {sections.map((raw) => {
        const section = parseSectionInput(raw);
        if (!section || !isSectionType(section.type)) return null;
        return storeSectionRegistry[section.type].render(section.props, {
          store,
          locale,
          sectionId: section.id,
        });
      })}
    </div>
  );
}
