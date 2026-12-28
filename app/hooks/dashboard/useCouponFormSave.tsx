"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import type { FieldErrors, UseFormReturn } from "react-hook-form";
import { couponFieldIds, couponFormHeadingId } from "@/app/helpers/dashboard/couponFormFocus";
import { couponFormDefaults, couponRequestBody } from "@/app/helpers/dashboard/couponFormValues";
import { reloadStalePage } from "@/app/helpers/dashboard/reloadStalePage";
import { saveVendorCoupon, type SaveCouponResult } from "@/app/helpers/dashboard/saveVendorCoupon";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponFormValues } from "@/app/lib/dashboard/couponFormSchema";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type FieldName = keyof typeof couponFieldIds;

/* The API's names of the fields that can show a refusal. */
const REFUSED_FIELDS = {
  code: "code",
  percent_bps: "percent",
  amount_cents: "amountCents",
  min_subtotal_cents: "minSubtotalCents",
  starts_at: "startDay",
  expires_at: "endDay",
  usage_limit: "usageLimit",
} as const;

/*
  The coupon form's save (build notes 20): the lock, the way back to the list
  with its message, and the server's refusals. A failed answer never clears
  what the seller typed.
*/
export function useCouponFormSave({
  locale,
  storeId,
  form,
  coupon,
  onCouponChange,
  requestFocus,
  canSave,
}: {
  locale: Locale;
  /** The store the page shows. */
  storeId: number;
  form: UseFormReturn<CouponFormValues>;
  coupon: Coupon | null;
  /** The coupon as the server now has it. */
  onCouponChange: (coupon: Coupon | null) => void;
  requestFocus: (id: string) => void;
  canSave: boolean;
}) {
  const t = useTranslation("couponForm");
  const tToast = useTranslation("coupons.toast");
  const router = useRouter();
  const { showToast } = useToast();
  const [saving, setSaving] = useState(false);
  const [savedOnce, setSavedOnce] = useState(false);
  /** What the last bar says after a save that no field explains. */
  const [failure, setFailure] = useState<string | null>(null);
  const [deleted, setDeleted] = useState(false);

  /** Marks the fields, and puts the focus on the first one in the page's order. */
  function refuse(refusals: Partial<Record<FieldName, string>>) {
    for (const [name, message] of Object.entries(refusals)) {
      form.setError(name as FieldName, { type: "server", message });
    }
    focusFirst((name) => name in refusals);
  }

  function focusFirst(isWrong: (name: FieldName) => boolean) {
    const first = (Object.keys(couponFieldIds) as FieldName[]).find(isWrong);
    if (first) requestFocus(couponFieldIds[first]);
  }

  /** Whether every field the API refused is now marked. */
  function refuseFields(fields: string[]): boolean {
    const refusals: Partial<Record<FieldName, string>> = {};
    for (const field of fields) {
      const name = REFUSED_FIELDS[field as keyof typeof REFUSED_FIELDS];
      // A saved coupon has no code field to mark.
      if (!name || (name === "code" && coupon)) continue;
      // The API compares the two dates and names the end.
      refusals[name] = name === "endDay" ? t.errors.endBeforeStart : t.errors.refused;
    }
    refuse(refusals);
    return fields.length > 0 && Object.keys(refusals).length === fields.length;
  }

  function markDeleted() {
    setDeleted(true);
    requestFocus(couponFormHeadingId);
  }

  function saved(answered: Coupon) {
    // The Back button brings this page back (FreshVisit): an empty form, or the saved coupon.
    const next = coupon && answered;
    onCouponChange(next);
    form.reset(couponFormDefaults(next));
    setSavedOnce(true);
    const message = coupon ? t.bar.savedToast : t.bar.addedToast;
    showToast(formatMessage(message, { code: isolate(answered.code) }), null);
    router.push(routes.vendor.coupons(locale));
  }

  function report(result: Extract<SaveCouponResult, { ok: false }>, code: string) {
    switch (result.code) {
      case "CODE_TAKEN":
        return refuse({ code: formatMessage(t.errors.codeTaken, { code: isolate(code) }) });
      case "LIMIT_TOO_LOW":
        onCouponChange(coupon && { ...coupon, used_count: result.used_count });
        return refuse({
          usageLimit: formatPlural(t.errors.limitTooLow, result.used_count, locale),
        });
      case "INVALID":
        if (!refuseFields(result.fields)) setFailure(t.bar.failed);
        return;
      case "GONE":
        // Only a saved coupon can have been deleted.
        if (coupon) return markDeleted();
        return setFailure(t.bar.failed);
      case "NOT_WRITABLE":
        return setFailure(t.bar.suspended);
      case "NO_ANSWER":
        return setFailure(tToast.noAnswer);
      case "STALE":
        return reloadStalePage(tToast.stale);
      case "FAILED":
        return setFailure(t.bar.failed);
    }
  }

  async function send(sent: CouponFormValues) {
    const body = couponRequestBody(sent, coupon);
    if (!body) return;
    setFailure(null);
    setSaving(true);
    const result = await saveVendorCoupon({
      couponId: coupon?.id ?? null,
      body,
      storeId,
      locale,
    });
    setSaving(false);
    if (result.ok) saved(result.data);
    else report(result, sent.code);
  }

  function focusFirstError(invalid: FieldErrors<CouponFormValues>) {
    focusFirst((name) => Boolean(invalid[name]));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving || !canSave) return;
    void form.handleSubmit(send, focusFirstError)();
  }

  return {
    saving,
    savedOnce,
    failure,
    deleted,
    markDeleted,
    forgetFailure: () => setFailure(null),
    submit,
  };
}
