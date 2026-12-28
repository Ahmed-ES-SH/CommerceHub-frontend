"use client";

import DialogShell from "@/app/components/global/DialogShell";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { useVendorProductActions } from "@/app/hooks/dashboard/useVendorProductActions";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type Actions = ReturnType<typeof useVendorProductActions>;

/*
  The dialogs of a product, as one (build notes 5): archive, unarchive, delete,
  request featuring and, once the server said that past orders hold the
  product, "can't be deleted": archive instead, or nothing to do when it is
  archived already. It stays mounted, so closing returns the focus.
*/
export default function VendorProductDialogs({ actions }: { actions: Actions }) {
  const t = useTranslation("vendorProducts.dialogs");
  const { dialog, busy, problem, closeDialog, confirm } = actions;
  const kind = dialog?.kind ?? "archive";
  const name = { name: <bdi>{dialog?.product.name}</bdi> };
  const shared = {
    open: dialog?.open ?? false,
    onOpenChange: (open: boolean) => {
      if (!open) closeDialog();
    },
    closeLabel: t.close,
    busy,
  };

  if (kind === "keptArchived") {
    return (
      <DialogShell
        {...shared}
        mode="choices"
        title={richMessage(t.keptArchived.title, name)}
        description={t.keptArchived.text}
        cancelLabel={t.close}
      />
    );
  }

  const copy = t[kind];
  const problemText = problem === "FAILED" ? copy.failed : problem && t.problems[problem];

  return (
    <DialogShell
      {...shared}
      mode="confirm"
      title={richMessage(copy.title, name)}
      description={copy.text}
      primaryLabel={copy.confirm}
      busyLabel={copy.busy}
      cancelLabel={t.cancel}
      onConfirm={confirm}
      error={problemText}
      variant={kind === "delete" ? "destructive" : "default"}
    />
  );
}
