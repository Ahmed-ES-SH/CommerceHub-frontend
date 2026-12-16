"use client";

import RegisterStorefrontPreview from "@/app/components/auth/register/RegisterStorefrontPreview";
import RegisterTypefaces from "@/app/components/auth/register/RegisterTypefaces";
import AuthField from "@/app/components/auth/shared/AuthField";
import StoreColorSwatches from "@/app/components/global/StoreColorSwatches";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { RegisterFormState } from "@/app/hooks/global/useRegisterForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { STORE_NAME_MAX } from "@/app/lib/global/studioOptions";

type RegisterVendorFieldsProps = { form: RegisterFormState };

/*
  What a vendor adds to the form: the store name with its counter, the store
  color and the store typeface. These fields appear for a vendor account
  only, and keep what was typed when the account type changes. Below 1080px
  the shopfront preview moves above the fields, so a seller on a phone sees
  color and type applied while picking them.
*/
export default function RegisterVendorFields({ form }: RegisterVendorFieldsProps) {
  const locale = useLocale();
  const t = useTranslation("register");
  const { errors, pending, storeName, storeNameRef } = form;
  const counter = formatMessage(t.storeNameCounter, {
    count: formatNumber(storeName.length, locale),
    max: formatNumber(STORE_NAME_MAX, locale),
  });
  const counterId = "register-store-name-counter";
  const remaining = STORE_NAME_MAX - storeName.length;

  return (
    <div className="grid gap-5 border-t border-kerb-line pt-5">
      <div className="lg:hidden">
        <RegisterStorefrontPreview
          name={storeName.trim() || t.vendorAside.defaultName}
          color={form.storeColor}
          face={form.storeFace}
          openingSoon={t.vendorAside.openingSoon}
          className="h-[150px] w-full"
        />
      </div>
      <AuthField
        ref={storeNameRef}
        id="register-store-name"
        name="storeName"
        type="text"
        dir="auto"
        autoComplete="organization"
        aria-describedby={counterId}
        label={t.storeNameLabel}
        labelAction={
          <span id={counterId} className="tnum text-[0.85rem] text-dusk-ink">
            {counter}
          </span>
        }
        value={storeName}
        maxLength={STORE_NAME_MAX}
        readOnly={pending}
        onChange={(event) => form.changeStoreName(event.target.value)}
        hint={t.storeNameHint}
        error={errors.storeName && t.errors[errors.storeName]}
      />
      {/* Read out only near the limit, so typing never chatters. */}
      <span aria-live="polite" className="sr-only">
        {remaining <= 3 ? counter : ""}
      </span>
      <StoreColorSwatches
        color={form.storeColor}
        onChange={form.changeStoreColor}
        legend={t.colorLabel}
        labels={t.swatches}
        idPrefix="register-color"
      />
      <RegisterTypefaces face={form.storeFace} onChange={form.changeStoreFace} />
    </div>
  );
}
