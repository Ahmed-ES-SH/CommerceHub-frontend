"use client";

import type { FormEvent } from "react";
import TextField from "@/app/components/global/form/TextField";
import FormDialog from "@/app/components/global/FormDialog";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { VendorStoreDeleteState } from "@/app/hooks/dashboard/useVendorStoreDelete";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  Deleting can't be undone, so the dialog says what goes and the seller types
  the store's address first (build notes 8).
*/
export default function VendorSettingsDeleteDialog({
  deletion,
  storeName,
  slug,
  productCount,
}: {
  deletion: VendorStoreDeleteState;
  storeName: string;
  slug: string;
  productCount: number;
}) {
  const t = useTranslation("storeSettings.delete.dialog");
  const locale = useLocale();
  const address = { slug: <bdi dir="ltr">{slug}</bdi> };

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void deletion.confirm();
  }

  return (
    <FormDialog
      open={deletion.open}
      onOpenChange={deletion.setOpen}
      title={formatMessage(t.title, { store: isolate(storeName) })}
      description={productCount > 0 ? formatPlural(t.text, productCount, locale) : t.textNoProducts}
      submitLabel={t.confirm}
      busyLabel={t.busy}
      cancelLabel={t.keep}
      closeLabel={t.close}
      onSubmit={submit}
      busy={deletion.busy}
      error={deletion.error}
      variant="destructive"
    >
      <TextField
        id="settings-delete-slug"
        label={richMessage(t.label, address)}
        dir="ltr"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        value={deletion.typed}
        onChange={(event) => deletion.type(event.target.value)}
        readOnly={deletion.busy}
        error={deletion.mismatch ? richMessage(t.mismatch, address) : undefined}
      />
    </FormDialog>
  );
}
