"use client";

import StoreLogoField from "@/app/components/vendorDashboard/shared/StoreLogoField";
import { storeLayerStyle } from "@/app/helpers/dashboard/storeLayerStyle";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { VendorSettingsFormState } from "@/app/hooks/dashboard/useVendorSettingsForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The store's logo (build notes 8). A new image shows at once but only replaces
  the old one when the changes are saved; while they are being saved, a bar
  runs over it. The field uses the words of Create store.
*/
export default function VendorSettingsLogoPanel({
  state,
  color,
  readOnly,
  demoSeller,
}: {
  state: VendorSettingsFormState;
  color: string;
  readOnly: boolean;
  /** The shared demo seller, who can't add or remove the logo. */
  demoSeller: boolean;
}) {
  const t = useTranslation("storeSettings.logo");
  const fields = useTranslation("createStore.fields");
  const { name, saved, busy, logo } = state;
  const store = isolate(name.trim() || saved.name);

  /* What saving will do to the logo, or null while it stays as it is. */
  function changeNote() {
    if (logo.removed) return t.removedNote;
    return logo.file ? t.pendingNote : null;
  }

  return (
    <section
      aria-labelledby="settings-logo-heading"
      style={storeLayerStyle(color)}
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-5"
    >
      <h2 id="settings-logo-heading" className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.title}
      </h2>
      <StoreLogoField
        id="settings-logo"
        inputRef={logo.inputRef}
        url={logo.url}
        alt={formatMessage(fields.logoAlt, { store })}
        chooseLabel={logo.url ? fields.logoReplace : fields.logoAdd}
        removeLabel={fields.logoRemove}
        note={fields.logoNote}
        error={logo.error}
        change={changeNote()}
        uploadingLabel={busy && logo.file ? t.uploading : null}
        // A file that can't be used is never shown, but it can still be taken away.
        canRemove={Boolean(logo.file) || logo.url !== null}
        onPick={logo.pick}
        onRemove={logo.remove}
        disabled={readOnly || busy}
        blockedReason={demoSeller ? t.demo : undefined}
      />
    </section>
  );
}
