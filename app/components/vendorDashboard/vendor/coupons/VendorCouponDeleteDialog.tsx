"use client";

import DialogShell from "@/app/components/global/DialogShell";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { useVendorCouponActions } from "@/app/hooks/dashboard/useVendorCouponActions";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type Deletion = ReturnType<typeof useVendorCouponActions>["deletion"];

/* Asks before a coupon goes for good (build notes 20). A failed delete keeps the dialog open with its message. */
export default function VendorCouponDeleteDialog({ deletion }: { deletion: Deletion }) {
  const t = useTranslation("coupons.delete");
  const { dialog, busy, failed, close, confirm } = deletion;
  const code = <bdi dir="ltr">{dialog?.coupon.code}</bdi>;

  return (
    <DialogShell
      mode="confirm"
      open={dialog?.open ?? false}
      onOpenChange={(open) => {
        if (!open) close();
      }}
      title={richMessage(t.title, { code })}
      description={t.text}
      primaryLabel={t.confirm}
      busyLabel={t.busy}
      cancelLabel={t.cancel}
      closeLabel={t.close}
      onConfirm={confirm}
      busy={busy}
      error={failed ? richMessage(t.failed, { code }) : null}
      variant="destructive"
    />
  );
}
