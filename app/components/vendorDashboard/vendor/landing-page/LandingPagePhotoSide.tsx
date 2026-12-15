"use client";

import ChoiceCards from "@/app/components/global/form/ChoiceCards";
import { sectionFieldId } from "@/app/helpers/dashboard/landingPageFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";

/*
  The side of the photo (build notes 19). The API says "left" and "right",
  and both mean start and end, so the layout mirrors in Arabic.
*/
export default function LandingPagePhotoSide({
  form,
  side,
  onChange,
}: {
  form: SectionFormFields;
  side: "left" | "right";
  onChange: (side: "left" | "right") => void;
}) {
  const t = useTranslation("landingPage.photoSide");
  const id = sectionFieldId(form.sectionId, "image_side");

  return (
    <ChoiceCards
      id={id}
      name={id}
      label={t.label}
      options={[
        { value: "left", label: t.start },
        { value: "right", label: t.end },
      ]}
      value={side}
      disabled={form.disabled}
      className={form.disabled ? "cursor-not-allowed opacity-50" : undefined}
      onChange={(event) => onChange(event.target.value === "right" ? "right" : "left")}
    />
  );
}
