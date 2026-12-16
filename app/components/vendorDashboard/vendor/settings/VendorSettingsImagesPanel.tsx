"use client";

import StoreLogoField from "@/app/components/vendorDashboard/shared/StoreLogoField";
import StorePhotoField from "@/app/components/vendorDashboard/shared/StorePhotoField";
import { storeLayerStyle } from "@/app/helpers/dashboard/storeLayerStyle";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { VendorSettingsFormState } from "@/app/hooks/dashboard/useVendorSettingsForm";
import type { VendorSettingsImageState } from "@/app/hooks/dashboard/useVendorSettingsImage";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The store's photo and its logo (build notes 8). A new image shows at once
  but only replaces the old one when the changes are saved; while they are
  being saved, a bar runs over it. The fields use the words of Create store.
*/
export default function VendorSettingsImagesPanel({
  state,
  color,
  readOnly,
}: {
  state: VendorSettingsFormState;
  color: string;
  readOnly: boolean;
}) {
  const t = useTranslation("storeSettings.images");
  const fields = useTranslation("createStore.fields");
  const { name, saved, busy, photo, logo } = state;
  const store = isolate(name.trim() || saved.name);
  const group = "flex flex-col gap-2";
  const label = "text-[0.9rem] font-semibold";

  function fieldProps(image: VendorSettingsImageState, words: typeof t.photo | typeof t.logo) {
    return {
      inputRef: image.inputRef,
      url: image.url,
      error: image.error,
      change: changeNote(image, words),
      uploadingLabel: busy && image.file ? words.uploading : null,
      // A file that can't be used is never shown, but it can still be taken away.
      canRemove: Boolean(image.file) || image.url !== null,
      onPick: image.pick,
      onRemove: image.remove,
      disabled: readOnly || busy,
    };
  }

  return (
    <section
      aria-labelledby="settings-images-heading"
      style={storeLayerStyle(color)}
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-5"
    >
      <h2 id="settings-images-heading" className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.title}
      </h2>
      <div role="group" aria-labelledby="settings-photo-label" className={group}>
        <span id="settings-photo-label" className={label}>
          {fields.photo}
        </span>
        <StorePhotoField
          {...fieldProps(photo, t.photo)}
          id="settings-photo"
          alt={formatMessage(fields.photoAlt, { store })}
          chooseLabel={photo.url ? fields.photoReplace : fields.photoAdd}
          removeLabel={fields.photoRemove}
          note={fields.photoNote}
        />
      </div>
      <div role="group" aria-labelledby="settings-logo-label" className={group}>
        <span id="settings-logo-label" className={label}>
          {fields.logo}
        </span>
        <StoreLogoField
          {...fieldProps(logo, t.logo)}
          id="settings-logo"
          alt={formatMessage(fields.logoAlt, { store })}
          chooseLabel={logo.url ? fields.logoReplace : fields.logoAdd}
          removeLabel={fields.logoRemove}
          note={fields.logoNote}
        />
      </div>
    </section>
  );
}

/** What saving will do to the image, or null while it stays as it is. */
function changeNote(image: VendorSettingsImageState, words: { pendingNote: string; removedNote: string }) {
  if (image.removed) return words.removedNote;
  return image.file ? words.pendingNote : null;
}
