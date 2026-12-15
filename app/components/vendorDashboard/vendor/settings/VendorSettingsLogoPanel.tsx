"use client";

import Image from "next/image";
import StoreLogoField from "@/app/components/vendorDashboard/shared/StoreLogoField";
import { vendorSettingsTheme } from "@/app/helpers/dashboard/vendorSettingsTheme";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import type { VendorSettingsFormState } from "@/app/hooks/dashboard/useVendorSettingsForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeInitials } from "@/app/lib/dashboard/createStoreOptions";

/*
  The logo (build notes 8): a large square with the logo whole, never
  cropped, or the store's initials on its color. A new logo shows at once but
  only replaces the old one when the changes are saved; while they are being
  saved, a bar runs over the square.
*/
export default function VendorSettingsLogoPanel({
  state,
  color,
  readOnly,
}: {
  state: VendorSettingsFormState;
  color: string;
  readOnly: boolean;
}) {
  const t = useTranslation("storeSettings.logo");
  const { form, name, logo, removeLogo, shownLogoUrl, saved, busy } = state;
  const storeName = name.trim() || saved.name;
  const uploading = busy && logo !== null;

  function explain(): string {
    if (removeLogo) return t.removedNote;
    if (logo) return t.pendingNote;
    return shownLogoUrl ? t.initialsNote : t.noLogoNote;
  }

  return (
    <section
      aria-labelledby="settings-logo-heading"
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-8 max-sm:p-5"
    >
      <h2 id="settings-logo-heading" className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.title}
      </h2>
      <StoreLogoField
        id="settings-logo"
        layout="stacked"
        disabled={readOnly || busy}
        preview={
          <div
            style={vendorSettingsTheme(color)}
            className="relative grid aspect-square w-full max-w-60 place-items-center overflow-hidden rounded-2xl border border-kerb-line bg-store-tint"
          >
            {shownLogoUrl ? (
              <Image
                src={shownLogoUrl}
                alt={formatMessage(t.alt, { store: isolate(storeName) })}
                width={240}
                height={240}
                unoptimized
                className="size-full object-contain p-4"
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid size-24 place-items-center rounded-2xl bg-store font-heading text-[2.2rem] font-extrabold text-store-on"
              >
                {storeInitials(storeName)}
              </span>
            )}
            {uploading && (
              <div
                role="progressbar"
                aria-label={t.uploading}
                className="absolute inset-x-4 bottom-4 h-2 overflow-hidden rounded-full bg-night-ink/20"
              >
                <div className="h-full w-1/2 rounded-full bg-night-ink motion-safe:animate-pulse" />
              </div>
            )}
          </div>
        }
        chooseLabel={shownLogoUrl ? t.replace : t.choose}
        removeLabel={t.remove}
        note={t.note}
        error={form.formState.errors.logo?.message}
        canRemove={shownLogoUrl !== null}
        onPick={state.pickLogo}
        onRemove={state.removeLogoNow}
      />
      <p className="m-0 text-[0.9rem] text-dusk-ink">{explain()}</p>
    </section>
  );
}
