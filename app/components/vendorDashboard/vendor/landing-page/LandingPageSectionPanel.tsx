"use client";

import PillButton from "@/app/components/global/PillButton";
import LandingPageSectionForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionForm";
import type { LandingPageProblem } from "@/app/helpers/dashboard/landingPageProblems";
import { removeSectionButtonId, sectionPanelId } from "@/app/helpers/dashboard/landingPageFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DraftSection, LandingPage } from "@/app/lib/dashboard/landingPage";
import type { ItemPlaces } from "@/app/lib/dashboard/landingPageForm";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

/*
  The panel of the selected section (build notes 19): its title, its
  form, and the way to remove it. The title can take the
  focus, so a seller who adds a section lands on the new panel.
*/
export default function LandingPageSectionPanel({
  section,
  problems,
  page,
  pageData,
  disabled,
  onPropsChange,
  onQuestionsArrange,
  onLeaveField,
  onRemove,
  onBack,
}: {
  section: DraftSection;
  /** The problems the form may show now. */
  problems: LandingPageProblem[];
  page: LandingPage;
  /** The store's goods, which the forms let the seller choose from. */
  pageData: StorePageData;
  /** A suspended store is read-only. */
  disabled: boolean;
  onPropsChange: (props: DraftSection["props"]) => void;
  onQuestionsArrange: (places: ItemPlaces) => void;
  onLeaveField: (field: string) => void;
  onRemove: () => void;
  onBack: () => void;
}) {
  const t = useTranslation("landingPage");

  return (
    <section className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4">
      <h2
        id={sectionPanelId(section.id)}
        tabIndex={-1}
        className="text-headline text-night-ink outline-none"
      >
        {t.types[section.type].edit}
      </h2>

      <LandingPageSectionForm
        key={section.id}
        section={section}
        problems={problems}
        page={page}
        pageData={pageData}
        disabled={disabled}
        onPropsChange={onPropsChange}
        onQuestionsArrange={onQuestionsArrange}
        onLeaveField={onLeaveField}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <PillButton variant="line" onClick={onBack} className="min-h-11 xl:hidden">
          {t.mobile.back}
        </PillButton>
        <PillButton
          id={removeSectionButtonId}
          variant="line"
          disabled={disabled}
          onClick={onRemove}
          className="ms-auto min-h-11 border-error-brick text-error-brick hover:bg-error-brick hover:text-canvas-white"
        >
          {t.panel.remove}
        </PillButton>
      </div>
    </section>
  );
}
