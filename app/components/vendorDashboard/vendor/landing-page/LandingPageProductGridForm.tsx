"use client";

import SwitchField from "@/app/components/global/form/SwitchField";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { sectionFieldId } from "@/app/helpers/dashboard/landingPageFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormProps } from "@/app/lib/dashboard/landingPageForm";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const limits = storeSectionLimits.product_grid;

/* The fields of All products (build notes 19). */
export default function LandingPageProductGridForm({
  form,
  data,
  onChange,
}: SectionFormProps<"product_grid">) {
  const t = useTranslation("landingPage.fields");

  return (
    <>
      <LandingPageTextField
        form={form}
        field="heading"
        label={t.heading}
        value={data.heading}
        limit={limits.heading}
        onChange={(heading) => onChange({ heading })}
      />
      <LandingPageTextField
        form={form}
        field="lede"
        label={t.shortTextOptional}
        value={data.lede}
        limit={limits.lede}
        multiline
        onChange={(lede) => onChange({ lede })}
      />
      <SwitchField
        id={sectionFieldId(form.sectionId, "show_filter")}
        label={t.showFilter}
        checked={data.show_filter}
        disabled={form.disabled}
        onChange={(event) => onChange({ show_filter: event.target.checked })}
      />
    </>
  );
}
