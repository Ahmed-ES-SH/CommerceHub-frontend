"use client";

import LandingPagePhotoField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePhotoField";
import LandingPagePhotoSide from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePhotoSide";
import LandingPageTextField from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageTextField";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormProps } from "@/app/lib/dashboard/landingPageForm";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import { storeSectionLimits } from "@/app/lib/global/storeSections/storeSectionLimits";

const limits = storeSectionLimits.text_image;

/* The fields of Text and image (build notes 19). The side matters only beside a photo. */
export default function LandingPageTextImageForm({
  form,
  data,
  photos,
  onChange,
}: SectionFormProps<"text_image"> & { photos: ImageResource[] }) {
  const t = useTranslation("landingPage.fields");
  const hasPhoto = photos.some((photo) => photo.id === data.image_key);
  const side = data.image_side ?? "left";

  return (
    <>
      <LandingPageTextField
        form={form}
        field="heading"
        label={t.headingOptional}
        value={data.heading}
        limit={limits.heading}
        onChange={(heading) => onChange({ heading })}
      />
      <LandingPageTextField
        form={form}
        field="body"
        label={t.text}
        value={data.body}
        limit={limits.body}
        multiline
        className="min-h-48"
        onChange={(body) => onChange({ body })}
      />
      <LandingPagePhotoField
        form={form}
        sectionType="text_image"
        photos={photos}
        heroPhoto={null}
        photoKey={data.image_key}
        onChange={(image_key) => onChange({ image_key, image_side: side })}
      />
      {hasPhoto && (
        <LandingPagePhotoSide
          form={form}
          side={side}
          onChange={(image_side) => onChange({ image_side })}
        />
      )}
    </>
  );
}
