"use client";

import { ImagePlus } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import FieldError from "@/app/components/global/form/FieldError";
import PillButton from "@/app/components/global/PillButton";
import LandingPagePhotoDialog from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePhotoDialog";
import { sectionFieldId } from "@/app/helpers/dashboard/landingPageFocus";
import { shownPhoto } from "@/app/helpers/dashboard/landingPagePhoto";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { SectionFormFields } from "@/app/lib/dashboard/landingPageForm";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import type { StoreSectionType } from "@/app/lib/global/storeSections/storeSectionSchemas";
import { cn } from "@/app/lib/global/utils";

/*
  The optional photo of a section, one of the store's product photos (build
  notes 19). A Hero without its own photo shows the store's photo, when the
  store has one, and the field says so. A photo that was deleted from its product is only a
  notice: the public page shows the section without it, so it never blocks
  publishing.
*/
export default function LandingPagePhotoField({
  form,
  sectionType,
  photos,
  heroPhoto,
  photoKey,
  onChange,
}: {
  form: SectionFormFields;
  /** Hero falls back to the store's photo; Text and image has no fallback. */
  sectionType: Extract<StoreSectionType, "hero" | "text_image">;
  photos: ImageResource[];
  heroPhoto: ImageResource | null;
  photoKey: string | null;
  onChange: (photoKey: string | null) => void;
}) {
  const t = useTranslation("landingPage.photo");
  const [choosing, setChoosing] = useState(false);
  const chooseRef = useRef<HTMLButtonElement>(null);
  const picked = photos.find((candidate) => candidate.id === photoKey);
  const shown = shownPhoto(sectionType, photoKey, photos, heroPhoto);
  // Without a photo of its own, a Hero shows the store's photo, if the store has one.
  const fallback = sectionType === "hero" && !picked && heroPhoto !== null;
  const deleted = photoKey !== null && !picked;
  const refusal = form.errorOf("image_key");
  // Removing a deleted photo from a Hero that falls back changes nothing to see, unless it was refused.
  const canRemove =
    photoKey !== null && (!!refusal || !(deleted && sectionType === "hero" && heroPhoto !== null));

  const id = sectionFieldId(form.sectionId, "image_key");
  const labelId = `${id}-label`;
  const deletedId = `${id}-deleted`;
  const refusalId = `${id}-refused`;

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

      <div className="flex flex-wrap items-center gap-3">
        {shown ? (
          <Image
            src={shown.url}
            alt={shown.alt_text}
            width={96}
            height={96}
            sizes="96px"
            className="size-24 rounded-[14px] border border-kerb-line object-cover"
          />
        ) : (
          <div className="flex size-24 items-center justify-center rounded-[14px] border border-dashed border-kerb-line text-dusk-ink">
            <ImagePlus className="size-6" aria-hidden="true" focusable="false" />
          </div>
        )}

        <div className="flex min-w-0 flex-col items-start gap-2">
          {fallback && <p className="m-0 text-sm text-dusk-ink">{t.storeFallback}</p>}
          {deleted && <FieldError id={deletedId}>{t.deleted}</FieldError>}
          {refusal && <FieldError id={refusalId}>{refusal}</FieldError>}
          <div className="flex flex-wrap gap-2">
            <PillButton
              ref={chooseRef}
              id={id}
              variant="line"
              disabled={form.disabled}
              aria-describedby={cn(deleted && deletedId, refusal && refusalId) || undefined}
              onClick={() => setChoosing(true)}
              className="min-h-11"
            >
              {picked ? t.change : t.choose}
            </PillButton>
            {canRemove && (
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
        </div>
      </div>

      <LandingPagePhotoDialog
        open={choosing && !form.disabled}
        photos={photos}
        currentKey={picked?.id ?? null}
        onClose={() => setChoosing(false)}
        onUse={onChange}
      />
    </div>
  );
}
