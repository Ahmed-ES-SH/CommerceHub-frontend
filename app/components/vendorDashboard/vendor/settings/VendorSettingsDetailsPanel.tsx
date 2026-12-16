"use client";

import { Lock } from "lucide-react";
import FieldWrapper from "@/app/components/global/form/FieldWrapper";
import TextareaField from "@/app/components/global/form/TextareaField";
import TextField from "@/app/components/global/form/TextField";
import StoreAddressBox from "@/app/components/vendorDashboard/shared/StoreAddressBox";
import StoreCopyLinkButton from "@/app/components/vendorDashboard/shared/StoreCopyLinkButton";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import type { VendorSettingsFormState } from "@/app/hooks/dashboard/useVendorSettingsForm";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { STORE_NAME_MAX } from "@/app/lib/dashboard/createStoreSchema";

/*
  The name, the web address and the description (build notes 8). The address
  is shown locked with "Copy link", because it can't change after the store
  is created. A store that can't be edited shows the same fields read-only.
*/
export default function VendorSettingsDetailsPanel({
  state,
  slug,
  readOnly,
  nameIsPublic,
}: {
  state: VendorSettingsFormState;
  slug: string;
  readOnly: boolean;
  /** Shoppers see the store, so a new name is public at once. */
  nameIsPublic: boolean;
}) {
  const t = useTranslation("storeSettings.details");
  const locale = useLocale();
  const { form, name } = state;
  const { errors } = form.formState;

  return (
    <section
      aria-labelledby="settings-details-heading"
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-5 lg:col-span-2"
    >
      <h2 id="settings-details-heading" className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.title}
      </h2>
      <TextField
        id="settings-name"
        label={t.name}
        dir="auto"
        autoComplete="off"
        maxLength={STORE_NAME_MAX}
        readOnly={readOnly}
        error={errors.name?.message}
        hint={nameIsPublic ? t.nameHint : undefined}
        labelAction={
          <span className="tnum text-[0.85rem] text-dusk-ink">
            {formatMessage(t.nameCount, { count: formatNumber(name.length, locale), max: STORE_NAME_MAX })}
          </span>
        }
        {...form.register("name")}
      />
      <FieldWrapper id="settings-address" label={t.address} hint={t.addressLocked}>
        {(controlProps) => (
          <div className="col-span-2 flex items-center gap-2">
            <StoreAddressBox
              {...controlProps}
              value={slug}
              readOnly
              trailing={
                <span className="flex flex-none items-center pe-3.5 text-dusk-ink">
                  <Lock className="size-[18px]" aria-hidden="true" focusable="false" />
                  <span className="sr-only">{t.addressLockedLabel}</span>
                </span>
              }
            />
            <StoreCopyLinkButton
              slug={slug}
              label={t.copyLink}
              copiedMessage={t.linkCopied}
              failedMessage={t.copyFailed}
            />
          </div>
        )}
      </FieldWrapper>
      <TextareaField
        id="settings-description"
        label={t.description}
        rows={6}
        dir="auto"
        readOnly={readOnly}
        error={errors.description?.message}
        {...form.register("description")}
      />
    </section>
  );
}
