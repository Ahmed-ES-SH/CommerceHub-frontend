"use client";

import { useId, useState, type FormEvent } from "react";
import DialogShell from "@/app/components/global/DialogShell";
import LandingPagePhotoOption from "@/app/components/vendorDashboard/vendor/landing-page/LandingPagePhotoOption";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ImageResource } from "@/app/lib/global/catalogTypes";

/*
  "Choose a photo" (build notes 19): every photo of the store's products as
  one group of radio buttons. There is no upload here, so a store without
  photos reads where to add one.
*/
export default function LandingPagePhotoDialog({
  open,
  photos,
  currentKey,
  onClose,
  onUse,
}: {
  open: boolean;
  photos: ImageResource[];
  /** The photo the section has now. */
  currentKey: string | null;
  onClose: () => void;
  onUse: (photoKey: string) => void;
}) {
  const t = useTranslation("landingPage.photo");
  const locale = useLocale();
  const groupName = useId();
  const [pickedKey, setPickedKey] = useState<string | null>(null);
  const [nothingChosen, setNothingChosen] = useState(false);
  const chosenKey = pickedKey ?? currentKey;

  // The dialog stays mounted, so each visit starts again from the section's photo.
  function close() {
    setPickedKey(null);
    setNothingChosen(false);
    onClose();
  }

  function pick(photoKey: string) {
    setPickedKey(photoKey);
    setNothingChosen(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (chosenKey === null) {
      setNothingChosen(true);
      return;
    }
    onUse(chosenKey);
    close();
  }

  const shell = {
    open,
    onOpenChange: (next: boolean) => {
      if (!next) close();
    },
    title: t.title,
    cancelLabel: t.cancel,
    closeLabel: t.close,
  };

  if (photos.length === 0) {
    return (
      <DialogShell mode="choices" {...shell}>
        <p className="m-0 text-dusk-ink">{t.empty}</p>
      </DialogShell>
    );
  }

  return (
    <DialogShell
      mode="form"
      size="wide"
      {...shell}
      primaryLabel={t.use}
      error={nothingChosen ? t.nothingChosen : null}
      onSubmit={submit}
    >
      <div
        role="radiogroup"
        aria-label={t.title}
        className="grid max-h-[50dvh] grid-cols-2 gap-3 overflow-y-auto p-2 sm:grid-cols-4"
      >
        {photos.map((photo, index) => (
          <LandingPagePhotoOption
            key={photo.id}
            photo={photo}
            groupName={groupName}
            label={formatMessage(t.option, {
              number: formatNumber(index + 1, locale),
              total: formatNumber(photos.length, locale),
            })}
            checked={photo.id === chosenKey}
            onPick={() => pick(photo.id)}
          />
        ))}
      </div>
    </DialogShell>
  );
}
