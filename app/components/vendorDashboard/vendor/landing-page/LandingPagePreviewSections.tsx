"use client";

import LandingPagePreviewSection from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePreviewSection";
import StoreNameBand from "@/app/components/global/storeSections/StoreNameBand";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

/*
  The draft as the store page will look: the store's name band, then every
  section in the seller's order, using the storefront's own components. Only
  the name band shows while the page has no sections (build notes 19).
*/
export default function LandingPagePreviewSections({
  store,
  locale,
  pageData,
  sections,
  selectedId,
  onSelect,
}: {
  store: StoreCard;
  locale: Locale;
  pageData: StorePageData;
  sections: DraftSection[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  const products = useTranslation("common.store.products");
  const countLabel = formatPlural(products, store.product_count, locale);

  return (
    <div className="min-h-full pb-28 max-sm:pb-21" style={storeThemeStyle(store.theme)}>
      <div className="site-wrap pt-16 max-sm:pt-12">
        <StoreNameBand store={store} countLabel={countLabel} />
      </div>
      {sections.map((section, index) => (
        <LandingPagePreviewSection
          key={section.id}
          section={section}
          index={index}
          store={store}
          locale={locale}
          pageData={pageData}
          selected={section.id === selectedId}
          onSelect={() => onSelect(section.id)}
        />
      ))}
    </div>
  );
}
