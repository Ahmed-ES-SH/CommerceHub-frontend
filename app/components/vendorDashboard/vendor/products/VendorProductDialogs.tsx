"use client";

import DialogShell from "@/app/components/global/DialogShell";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { useVendorProductActions } from "@/app/hooks/dashboard/useVendorProductActions";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type Actions = ReturnType<typeof useVendorProductActions>;

/*
  The dialogs of a product, as one (build notes 5): archive, delete, nominate
  for the home page, and "can't be deleted, archive instead" once the server
  said that past orders hold the product. It stays mounted, so closing returns the focus.
*/
export default function VendorProductDialogs({ actions }: { actions: Actions }) {
  const t = useTranslation("vendorProducts.dialogs");
  const { dialog, busy, problem, closeDialog, confirm } = actions;
  const kind = dialog?.kind ?? "archive";
  const copy = t[kind];
  const problemText = problem === "changed" ? t.changed : copy.failed;

  return (
    <DialogShell
      mode="confirm"
      open={dialog?.open ?? false}
      onOpenChange={(open) => {
        if (!open) closeDialog();
      }}
      title={richMessage(copy.title, { name: <bdi>{dialog?.product.name}</bdi> })}
      description={copy.text}
      primaryLabel={copy.confirm}
      busyLabel={copy.busy}
      cancelLabel={t.cancel}
      closeLabel={t.close}
      onConfirm={confirm}
      busy={busy}
      error={problem ? problemText : null}
      variant={kind === "delete" ? "destructive" : "default"}
    />
  );
}
