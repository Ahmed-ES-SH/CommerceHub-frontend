"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import FieldError from "@/app/components/global/form/FieldError";
import PillButton from "@/app/components/global/PillButton";
import LandingPagePhotoDialog from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePhotoDialog";
import { sectionFieldId } from "@/app/helpers/dashboard/landingPageFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";
import type { ImageResource } from "@/app/lib/global/catalogTypes";

/*
  The optional photo of a section, one of the store's product photos (build
  notes 19). A photo that was deleted from its product is only a notice: the
  public page shows the section without it, so it never blocks publishing.
*/
export default function LandingPagePhotoField({
  form,
  photos,
  photoKey,
  onChange,
}: {
  form: SectionFormFields;
  photos: ImageResource[];
  photoKey: string | null;
  onChange: (photoKey: string | null) => void;
}) {
  const t = useTranslation("landingPage.photo");
  const [choosing, setChoosing] = useState(false);
  const chooseRef = useRef<HTMLButtonElement>(null);
  const photo = photos.find((candidate) => candidate.id === photoKey);
  const deleted = photoKey !== null && !photo;

  const id = sectionFieldId(form.sectionId, "image_key");
  const labelId = `${id}-label`;
  const deletedId = `${id}-deleted`;

  function removePhoto() {
    onChange(null);
    // "Remove photo" goes away with the photo, and this button stays.
    chooseRef.current?.focus();
  }

  return (
    <div role="group" aria-labelledby={labelId} className="flex flex-col items-start gap-3">
      <span id={labelId} className="text-[0.9rem] font-semibold">
        {t.label}
      </span>
      {photo && (
        <Image
          src={photo.url}
          alt={photo.alt_text}
          width={160}
          height={160}
          sizes="160px"
          className="size-40 rounded-xl border border-kerb-line object-cover"
        />
      )}
      {deleted && <FieldError id={deletedId}>{t.deleted}</FieldError>}
      <div className="flex flex-wrap gap-2">
        <PillButton
          ref={chooseRef}
          id={id}
          variant="line"
          disabled={form.disabled}
          aria-describedby={deleted ? deletedId : undefined}
          onClick={() => setChoosing(true)}
          className="min-h-11"
        >
          {photo ? t.change : t.choose}
        </PillButton>
        {photoKey !== null && (
          <PillButton
            variant="line"
            disabled={form.disabled}
            onClick={removePhoto}
            className="min-h-11"
          >
            {t.remove}
          </PillButton>
        )}
      </div>
      <LandingPagePhotoDialog
        open={choosing}
        photos={photos}
        currentKey={photo?.id ?? null}
        onClose={() => setChoosing(false)}
        onUse={onChange}
      />
    </div>
  );
}
