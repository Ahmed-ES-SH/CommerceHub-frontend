"use client";

import StoreLogoField from "@/app/components/vendorDashboard/shared/StoreLogoField";
import CreateStoreFieldLabel from "@/app/components/vendorDashboard/vendor/create-store/CreateStoreFieldLabel";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CreateStoreFormState } from "@/app/hooks/dashboard/useCreateStoreForm";

/* The logo of the store, which the page never waits for. */
export default function CreateStoreLogo({ form }: { form: CreateStoreFormState }) {
  const t = useTranslation("createStore");
  const { logo } = form;
  const store = isolate(form.name.trim() || t.preview.defaultName);

  return (
    <div role="group" aria-labelledby="create-store-logo-label" className="flex flex-col gap-2">
      <span id="create-store-logo-label" className="text-[0.9rem] font-semibold">
        <CreateStoreFieldLabel label={t.fields.logo} need={t.fields.optional} />
      </span>
      <StoreLogoField
        id="create-store-logo"
        inputRef={logo.inputRef}
        url={logo.url}
        alt={formatMessage(t.fields.logoAlt, { store })}
        chooseLabel={logo.url ? t.fields.logoReplace : t.fields.logoAdd}
        removeLabel={t.fields.logoRemove}
        note={t.fields.logoNote}
        error={logo.error}
        canRemove={Boolean(logo.file) || logo.url !== null}
        onPick={logo.pick}
        onRemove={logo.remove}
      />
    </div>
  );
}
