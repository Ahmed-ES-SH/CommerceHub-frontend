"use client";

import LandingPageButtonFields from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageButtonFields";
import LandingPagePhotoField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePhotoField";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormProps } from "@/app/lib/dashboard/landingPageForm";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const limits = storeSectionLimits.hero;

/* The fields of a Hero (build notes 19). */
export default function LandingPageHeroForm({
  form,
  data,
  photos,
  heroPhoto,
  onChange,
}: SectionFormProps<"hero"> & { photos: ImageResource[]; heroPhoto: ImageResource | null }) {
  const t = useTranslation("landingPage.fields");

  return (
    <>
      <LandingPageTextField
        form={form}
        field="heading"
        label={t.headline}
        value={data.heading}
        limit={limits.heading}
        onChange={(heading) => onChange({ heading })}
      />
      <LandingPageTextField
        form={form}
        field="subheading"
        label={t.shortText}
        value={data.subheading}
        limit={limits.subheading}
        multiline
        onChange={(subheading) => onChange({ subheading })}
      />
      <LandingPageButtonFields
        form={form}
        label={data.cta_label}
        href={data.cta_href}
        labelLimit={limits.cta_label}
        onChange={onChange}
      />
      <LandingPagePhotoField
        form={form}
        sectionType="hero"
        photos={photos}
        heroPhoto={heroPhoto}
        photoKey={data.image_key}
        onChange={(image_key) => onChange({ image_key })}
      />
    </>
  );
}
