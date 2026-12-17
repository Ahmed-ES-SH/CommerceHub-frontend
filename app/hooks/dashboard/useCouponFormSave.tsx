"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { FieldErrors, UseFormReturn } from "react-hook-form";
import { couponFieldIds, couponFormHeadingId } from "@/app/helpers/dashboard/couponFormFocus";
import { couponFormDefaults, couponRulesOf, couponTimingOf } from "@/app/helpers/dashboard/couponFormValues";
import { saveVendorCoupon } from "@/app/helpers/dashboard/saveVendorCoupon";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponFormValues } from "@/app/lib/dashboard/couponFormSchema";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The coupon form's save (build notes 20): the lock, the way back to the list
  with its message, and the server's refusals. A failed answer never clears
  what the seller typed.
*/
export function useCouponFormSave({
  locale,
  form,
  coupon,
  onCouponChange,
  requestFocus,
  canSave,
  scenario,
}: {
  locale: Locale;
  form: UseFormReturn<CouponFormValues>;
  coupon: Coupon | null;
  /** The coupon as the server now has it. */
  onCouponChange: (coupon: Coupon | null) => void;
  requestFocus: (id: string) => void;
  canSave: boolean;
  scenario: string;
}) {
  const t = useTranslation("couponForm");
  const router = useRouter();
  const { showToast } = useToast();
  const [saving, setSaving] = useState(false);
  const [savedOnce, setSavedOnce] = useState(false);
  const [failed, setFailed] = useState(false);
  const [deleted, setDeleted] = useState(false);

  function refuse(name: "code" | "usageLimit", message: string) {
    form.setError(name, { type: "server", message });
    requestFocus(couponFieldIds[name]);
  }

  async function send(sent: CouponFormValues) {
    const discount = couponRulesOf(sent);
    if (!discount) return;
    setFailed(false);
    setSaving(true);
    const result = await saveVendorCoupon({
      coupon,
      code: sent.code,
      settings: { ...discount, ...couponTimingOf(sent, coupon) },
      scenario,
    });
    setSaving(false);

    if (result.ok) {
      // The Back button brings this page back (FreshVisit): an empty form, or the saved coupon.
      const next = coupon && result.data;
      onCouponChange(next);
      form.reset(couponFormDefaults(next));
      setSavedOnce(true);
      const message = coupon ? t.bar.savedToast : t.bar.addedToast;
      showToast(formatMessage(message, { code: isolate(sent.code) }), null);
      router.push(routes.vendor.coupons(locale));
    } else if (result.code === "CODE_TAKEN") {
      refuse("code", formatMessage(t.errors.codeTaken, { code: isolate(sent.code) }));
    } else if (result.code === "LIMIT_TOO_LOW") {
      onCouponChange(coupon && { ...coupon, used_count: result.used_count });
      refuse("usageLimit", formatPlural(t.errors.limitTooLow, result.used_count, locale));
    } else if (result.code === "NOT_FOUND") {
      setDeleted(true);
      requestFocus(couponFormHeadingId);
    } else {
      setFailed(true);
    }
  }

  function focusFirstError(invalid: FieldErrors<CouponFormValues>) {
    const first = (Object.keys(couponFieldIds) as (keyof typeof couponFieldIds)[]).find(
      (name) => invalid[name],
    );
    if (first) requestFocus(couponFieldIds[first]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !canSave) return;
    void form.handleSubmit(send, focusFirstError)();
  }

  return { saving, savedOnce, failed, deleted, forgetFailure: () => setFailed(false), submit };
}
