"use client";

import LandingPagePreviewPlace from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePreviewPlace";
import StoreProductGrid from "@/app/components/global/storeSections/StoreProductGrid";
import { storeSectionRegistry } from "@/app/components/global/storeSections/storeSectionRegistry";
import { landingPagePreviewProps } from "@/app/helpers/dashboard/landingPagePreviewProps";
import { sectionShowsNothing } from "@/app/helpers/dashboard/sectionShowsNothing";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DraftSection } from "@/app/lib/dashboard/landingPage";
import { landingPageIcons } from "@/app/lib/dashboard/landingPageIcons";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { storeSectionPropsSchemas } from "@/app/lib/global/storeSections/storeSectionSchemas";
import type { StoreGridProps, StorePageData } from "@/app/lib/global/storeSections/storePageData";
import { cn } from "@/app/lib/global/utils";

/*
  One section of the draft inside its wrapper (build notes 19). The section
  itself is inert, so its links, buttons and fields do nothing, and a
  transparent button over it selects it. A section whose props fail its
  schema yet shows a dashed place instead, so the seller sees what is left to
  fill in. So does one that shoppers don't see because its goods are gone.
*/
export default function LandingPagePreviewSection({
  section,
  index,
  store,
  locale,
  pageData,
  selected,
  onSelect,
}: {
  section: DraftSection;
  index: number;
  store: StoreCard;
  locale: Locale;
  pageData: StorePageData;
  selected: boolean;
  onSelect: () => void;
}) {
  const t = useTranslation("landingPage.preview");
  const names = useTranslation("landingPage.types");
  const name = names[section.type].name;
  const Icon = landingPageIcons[section.type];
  const checked = storeSectionPropsSchemas[section.type].safeParse(landingPagePreviewProps(section));

  function renderGrid(grid: StoreGridProps) {
    return <StoreProductGrid {...grid} activeCategory={null} />;
  }

  function renderContent() {
    if (!checked.success) {
      return <LandingPagePreviewPlace icon={Icon} text={formatMessage(t.fill, { type: name })} />;
    }
    if (sectionShowsNothing(section, pageData)) {
      return <LandingPagePreviewPlace icon={Icon} text={formatMessage(t.notSeen, { type: name })} />;
    }
    return storeSectionRegistry[section.type].render(
      checked.data,
      { store, locale, sectionId: section.id },
      { pageData, renderGrid },
    );
  }

  return (
    <div
      id={`preview-${section.id}`}
      className={cn(
        "relative",
        // Every section is a first child inside its wrapper, so the wrappers
        // after the first restore the normal space between sections.
        index > 0 && "[&>div>section]:pt-28! max-sm:[&>div>section]:pt-21!",
        selected && "outline-3 outline-awning-cobalt",
      )}
    >
      <div inert>{renderContent()}</div>
      <button
        type="button"
        tabIndex={-1}
        aria-label={formatMessage(t.edit, { name })}
        onClick={onSelect}
        className="absolute inset-0 cursor-pointer"
      />
      {selected && (
        <span className="pointer-events-none absolute -top-3 start-3 rounded-full bg-night-ink px-2.5 py-0.5 text-[0.75rem] font-bold text-canvas-white">
          {t.editing}
        </span>
      )}
    </div>
  );
}
