"use client";

import { CircleAlert } from "lucide-react";
import SaveBar from "@/app/components/global/form/SaveBar";
import { newCouponBarText } from "@/app/helpers/dashboard/couponFormText";
import { saveBarState } from "@/app/helpers/dashboard/saveBarState";
import type { CouponFormState } from "@/app/hooks/dashboard/useCouponForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/*
  The last bar (build notes 20). A saved coupon uses the shared SaveBar with
  its state; a new one always has both buttons and says when shoppers can use
  it.
*/
export default function CouponFormBar({ form }: { form: CouponFormState }) {
  const t = useTranslation("couponForm.bar");
  const { coupon, dirty, savedOnce, saving, failure, timing, clock, storeWaiting } = form;
  const barState = saveBarState(dirty, savedOnce);
  const saveDisabled = coupon !== null && barState !== "unsaved";
  const discardLabel = coupon ? t.discard : t.cancel;
  const saveLabel = coupon ? t.save : t.add;

  function status() {
    if (saving) return t.saving;
    if (failure) {
      return (
        <span className="flex items-start gap-2 font-semibold text-error-brick">
          <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
          <span>{failure}</span>
        </span>
      );
    }
    return coupon ? t.changed : newCouponBarText(timing, clock, storeWaiting, t);
  }

  const message = status();
  const barProps = coupon
    ? { state: barState, status: saving || failure || dirty ? message : undefined }
    : { status: message };

  return (
    <SaveBar
      {...barProps}
      saveLabel={saveLabel}
      discardLabel={discardLabel}
      onDiscard={coupon ? form.discard : form.cancel}
      busy={saving}
      busyLabel={t.saving}
      saveDisabled={saveDisabled}
    />
  );
}
