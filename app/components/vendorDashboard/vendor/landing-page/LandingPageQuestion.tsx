"use client";

import { useId } from "react";
import LandingPageItemActions from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageItemActions";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";
import type { FaqSectionProps } from "@/app/lib/global/storeSections/storeSectionSchemas";

type FaqItem = FaqSectionProps["items"][number];

const limits = storeSectionLimits.faq;

/* One question of an FAQ with its answer (build notes 19). */
export default function LandingPageQuestion({
  form,
  path,
  name,
  item,
  first,
  last,
  onChange,
  onMove,
  onRemove,
}: {
  form: SectionFormFields;
  path: string;
  /** Such as "Question 2". */
  name: string;
  item: FaqItem;
  first: boolean;
  last: boolean;
  onChange: (change: Partial<FaqItem>) => void;
  onMove: (direction: "up" | "down") => void;
  onRemove: () => void;
}) {
  const t = useTranslation("landingPage.questions");
  const nameId = useId();

  return (
    <li>
      <div
        role="group"
        aria-labelledby={nameId}
        className="flex flex-col gap-4 rounded-xl border border-kerb-line p-3"
      >
        <div className="flex items-center gap-2">
          <span id={nameId} className="text-[0.92rem] font-bold">
            {name}
          </span>
          <LandingPageItemActions
            form={form}
            path={path}
            name={name}
            first={first}
            last={last}
            onMove={onMove}
            onRemove={onRemove}
          />
        </div>
        <LandingPageTextField
          form={form}
          field={`${path}.question`}
          label={t.question}
          value={item.question}
          limit={limits.question}
          onChange={(question) => onChange({ question })}
        />
        <LandingPageTextField
          form={form}
          field={`${path}.answer`}
          label={t.answer}
          value={item.answer}
          limit={limits.answer}
          multiline
          onChange={(answer) => onChange({ answer })}
        />
      </div>
    </li>
  );
}
