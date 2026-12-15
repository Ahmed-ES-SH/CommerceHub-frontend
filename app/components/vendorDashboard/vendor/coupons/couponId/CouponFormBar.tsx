"use client";

import { Check, CircleAlert } from "lucide-react";
import SaveBar from "@/app/components/global/form/SaveBar";
import { newCouponBarText } from "@/app/helpers/dashboard/couponFormText";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The last bar (build notes 20). A saved coupon has buttons only while
  something differs; a new one always has them, and says when shoppers can
  use it.
*/
export default function CouponFormBar({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.bar");
  const { coupon, dirty, saving, failed, timing, clock, storeWaiting } = form;

  if (coupon && !dirty) {
    return (
      <p className="flex min-h-11 items-center gap-2 rounded-2xl border border-kerb-line bg-canvas-white px-5 py-3 text-sm text-dusk-ink">
        <Check className="size-4 flex-none" aria-hidden="true" focusable="false" />
        {t.saved}
      </p>
    );
  }

  function status() {
    if (saving) return t.saving;
    if (failed) {
      return (
        <span className="flex items-start gap-2 font-semibold text-error-brick">
          <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
          <span>{t.failed}</span>
        </span>
      );
    }
    return coupon ? t.changed : newCouponBarText(timing, clock, storeWaiting, t);
  }

  return (
    <SaveBar
      status={status()}
      saveLabel={coupon ? t.save : t.add}
      discardLabel={coupon ? t.discard : t.cancel}
      onDiscard={coupon ? form.discard : form.cancel}
      busy={saving}
      busyLabel={t.saving}
    />
  );
}
