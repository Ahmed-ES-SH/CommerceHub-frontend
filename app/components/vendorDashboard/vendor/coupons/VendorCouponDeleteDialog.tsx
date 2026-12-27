"use client";

import DialogShell from "@/app/components/global/DialogShell";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { useVendorCouponActions } from "@/app/hooks/dashboard/useVendorCouponActions";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type Deletion = ReturnType<typeof useVendorCouponActions>["deletion"];

/* Asks before a coupon goes for good (build notes 20). A failed delete keeps the dialog open with its message. */
export default function VendorCouponDeleteDialog({ deletion }: { deletion: Deletion }) {
  const t = useTranslation("coupons.delete");
  const toast = useTranslation("coupons.toast");
  const { coupon, open, busy, problem, close, confirm } = deletion;
  const code = <bdi dir="ltr">{coupon?.code}</bdi>;
  // At the title's full size only about 8 characters share a line.
  const titleCode = (
    <bdi dir="ltr" className={(coupon?.code.length ?? 0) > 8 ? "text-[0.6em]" : undefined}>
      {coupon?.code}
    </bdi>
  );

  function errorText() {
    if (problem === "NO_ANSWER") return toast.noAnswer;
    return problem === "FAILED" ? richMessage(t.failed, { code }) : null;
  }

  return (
    <DialogShell
      mode="confirm"
      open={open}
      onOpenChange={(next) => {
        if (!next) close();
      }}
      title={richMessage(t.title, { code: titleCode })}
      description={t.text}
      primaryLabel={t.confirm}
      busyLabel={t.busy}
      cancelLabel={t.cancel}
      closeLabel={t.close}
      onConfirm={confirm}
      busy={busy}
      error={errorText()}
      variant="destructive"
    />
  );
}
