"use client";

import { ArrowLeft } from "lucide-react";
import PillButton from "@/app/components/global/PillButton";
import LandingPageSectionForm from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageSectionForm";
import type { LandingPageProblem } from "@/app/helpers/dashboard/landingPageProblems";
import {
  removeSectionButtonId,
  sectionFormScrollId,
  sectionPanelId,
} from "@/app/helpers/dashboard/landingPageFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { DraftSection, LandingPage } from "@/app/lib/dashboard/landingPage";
import type { ItemPlaces } from "@/app/lib/dashboard/landingPageForm";
import type { StorePageData } from "@/app/lib/global/storeSections/storePageData";

/*
  The panel of the selected section (build notes 19): the way back on narrow
  screens, its title, its form, and the way to remove it. The title can take
  the focus, so a seller who chooses a section lands on its panel. From xl
  the panel scrolls by itself.
*/
export default function LandingPageSectionPanel({
  section,
  problems,
  refusedFields,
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
  /** What Laravel refused of this section; null stands for the section itself. */
  refusedFields: (string | null)[];
  page: LandingPage;
  /** The store's goods, which the forms let the seller choose from. */
  pageData: StorePageData;
  /** The page is read-only. */
  disabled: boolean;
  onPropsChange: (props: DraftSection["props"]) => void;
  onQuestionsArrange: (places: ItemPlaces) => void;
  onLeaveField: (field: string) => void;
  onRemove: () => void;
  onBack: () => void;
}) {
  const t = useTranslation("landingPage");

  return (
    <section
      id={sectionFormScrollId}
      className="relative flex h-full min-h-0 flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-4 xl:overflow-y-auto xl:overscroll-contain"
    >
      <PillButton
        variant="line"
        onClick={onBack}
        className="min-h-11 self-start min-[90rem]:hidden"
      >
        <ArrowLeft className="size-4 rtl:-scale-x-100" aria-hidden="true" focusable="false" />
        {t.mobile.back}
      </PillButton>

      <h2
        id={sectionPanelId(section.id)}
        tabIndex={-1}
        className="font-heading text-xl font-extrabold text-night-ink outline-none"
      >
        {t.types[section.type].edit}
      </h2>

      {refusedFields.length > 0 && (
        <p
          role="alert"
          className="m-0 rounded-2xl border-[1.5px] border-error-brick p-4 text-[0.95rem] font-semibold"
        >
          {t.refused.section}
        </p>
      )}

      <LandingPageSectionForm
        key={section.id}
        section={section}
        problems={problems}
        refusedFields={refusedFields}
        page={page}
        pageData={pageData}
        disabled={disabled}
        onPropsChange={onPropsChange}
        onQuestionsArrange={onQuestionsArrange}
        onLeaveField={onLeaveField}
      />

      <div className="flex justify-end">
        <PillButton
          id={removeSectionButtonId}
          variant="line"
          disabled={disabled}
          onClick={onRemove}
          className="min-h-11 border-error-brick text-error-brick hover:bg-error-brick hover:text-canvas-white"
        >
          {t.panel.remove}
        </PillButton>
      </div>
    </section>
  );
}
