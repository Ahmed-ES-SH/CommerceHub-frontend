"use client";

import LandingPageButtonFields from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageButtonFields";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormProps } from "@/app/lib/dashboard/landingPageForm";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const limits = storeSectionLimits.banner;

/* The fields of a Banner (build notes 19). */
export default function LandingPageBannerForm({ form, data, onChange }: SectionFormProps<"banner">) {
  const t = useTranslation("landingPage.fields");

  return (
    <>
      <LandingPageTextField
        form={form}
        field="text"
        label={t.text}
        value={data.text}
        limit={limits.text}
        multiline
        onChange={(text) => onChange({ text })}
      />
      <LandingPageButtonFields
        form={form}
        label={data.cta_label}
        href={data.cta_href}
        labelLimit={limits.cta_label}
        onChange={onChange}
      />
    </>
  );
}
