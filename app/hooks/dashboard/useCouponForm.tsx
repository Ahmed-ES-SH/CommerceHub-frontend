"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { couponFieldIds, couponFormHeadingId, focusCouponField } from "@/app/helpers/dashboard/couponFormFocus";
import { couponFormMessages } from "@/app/helpers/dashboard/couponFormText";
import {
  couponDiscountOf,
  couponFormDefaults,
  couponFormSaved,
  couponRulesOf,
  couponTimingOf,
  couponValueEmpty,
} from "@/app/helpers/dashboard/couponFormValues";
import { setVendorCouponActive } from "@/app/helpers/dashboard/setVendorCouponActive";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useCouponExample } from "@/app/hooks/dashboard/useCouponExample";
import { useCouponFormSave } from "@/app/hooks/dashboard/useCouponFormSave";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { useBrowserTimeZone } from "@/app/hooks/global/useBrowserTimeZone";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import { couponFormSchema, isCouponCode, type CouponFormValues } from "@/app/lib/dashboard/couponFormSchema";
import type { CouponDiscount, CouponFormData } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type FieldName = keyof CouponFormValues;

function previewCodeOf(coupon: CouponFormData["coupon"], code: string): string {
  if (coupon) return coupon.code;
  if (isCouponCode(code)) return code;
  return "";
}

/*
  The coupon form's state (build notes 20): the fields, their messages, the
  example cart and the warning before leaving; useCouponFormSave sends them.
  A message appears when a field is left or the form is sent, and goes as
  soon as it is no longer true.
*/
export function useCouponForm({
  locale,
  data,
  scenario,
}: {
  locale: Locale;
  data: CouponFormData;
  scenario: string;
}) {
  const t = useTranslation("couponForm");
  const tToast = useTranslation("coupons.toast");
  const requestFocus = useFocusRequest(focusCouponField);
  const { showToast } = useToast();
  const timeZone = useBrowserTimeZone();
  const [coupon, setCoupon] = useState(data.coupon);
  const [turningOff, setTurningOff] = useState(false);
  const readOnly = data.store_status === "suspended";

  const saved = useMemo(() => couponFormSaved(coupon, timeZone), [coupon, timeZone]);
  const schema = useMemo(
    () => couponFormSchema(couponFormMessages(t.errors, locale), saved),
    [t.errors, locale, saved],
  );
  const form = useForm<CouponFormValues>({
    resolver: zodResolver(schema),
    defaultValues: couponFormDefaults(coupon),
  });
  // Every field has a default, so none of them is ever missing.
  const values = useWatch({ control: form.control }) as CouponFormValues;
  const { errors, isDirty, dirtyFields } = form.formState;
  const isActiveField = form.register("isActive");

  const { type, percent, amountCents, minSubtotalCents } = values;
  const rules = useMemo(
    () => couponRulesOf({ type, percent, amountCents, minSubtotalCents }),
    [type, percent, amountCents, minSubtotalCents],
  );
  const valueEmpty = couponValueEmpty(values);
  const hasValue = couponDiscountOf(values) !== null;
  const { example, isDefault: exampleIsDefault } = useCouponExample({
    initial: data.example,
    rules,
    couponId: coupon?.id ?? null,
    empty: valueEmpty,
    scenario,
  });

  const save = useCouponFormSave({
    locale,
    form,
    coupon,
    onCouponChange: setCoupon,
    requestFocus,
    canSave: !readOnly && (coupon === null || isDirty),
    scenario,
  });

  const { dialog: unsavedDialog, requestLeave } = useUnsavedChanges(isDirty && !save.deleted, {
    description: values.code
      ? formatMessage(t.unsaved.text, { code: isolate(values.code) })
      : t.unsaved.textNoCode,
  });

  function change<Name extends FieldName>(name: Name, value: CouponFormValues[Name]) {
    form.setValue<FieldName>(name, value, { shouldDirty: true });
    // The server's answer about another field still holds.
    const shown = (Object.keys(errors) as FieldName[]).filter(
      (field) => field === name || errors[field]?.type !== "server",
    );
    if (shown.length > 0) void form.trigger(shown);
  }

  /** A field that nobody changed has nothing to say yet. */
  function leave(...names: FieldName[]) {
    if (names.some((name) => dirtyFields[name])) void form.trigger(names);
  }

  /** The other type has another value, so the old one goes. */
  function changeType(next: CouponDiscount["type"]) {
    form.clearErrors(["percent", "amountCents"]);
    form.setValue("type", next, { shouldDirty: true });
    form.setValue("percent", "", { shouldDirty: true });
    form.setValue("amountCents", null, { shouldDirty: true });
  }

  function changeDay(name: "startDay" | "endDay", day: string) {
    change(name, day === saved[name] ? null : day);
  }

  function discard() {
    form.reset(couponFormDefaults(coupon));
    save.forgetFailure();
    requestFocus(couponFormHeadingId);
  }

  /** Turns a saved coupon off from the header; its other unsaved edits stay. */
  async function turnOff() {
    if (!coupon || turningOff || readOnly) return;
    setTurningOff(true);
    const result = await setVendorCouponActive(coupon, false, scenario);
    setTurningOff(false);
    const code = isolate(coupon.code);
    if (!result.ok) {
      showToast(formatMessage(tToast.notChanged, { code }), null);
      return;
    }
    setCoupon(result.data);
    form.resetField("isActive", { defaultValue: result.data.is_active });
    showToast(formatMessage(tToast.off, { code }), null);
  }

  return {
    coupon,
    storeSlug: data.store_slug,
    values,
    saved,
    rules,
    timing: { ...couponTimingOf(values, coupon), used_count: saved.usedCount },
    clock: { locale, now: data.now, timeZone },
    storeWaiting: data.store_status === "pending" || data.store_status === "rejected",
    example,
    exampleIsDefault,
    hasValue,
    isActiveField,
    previewCode: previewCodeOf(coupon, values.code),
    readOnly,
    dirty: isDirty,
    saving: save.saving,
    savedOnce: save.savedOnce,
    failed: save.failed,
    deleted: save.deleted,
    unsavedDialog,
    errorOf: (name: keyof typeof couponFieldIds) => errors[name]?.message,
    change,
    changeType,
    changeDay,
    leave,
    discard,
    turnOff,
    turningOff,
    cancel: () => requestLeave(routes.vendor.coupons(locale)),
    submit: save.submit,
  };
}

export type CouponFormState = ReturnType<typeof useCouponForm>;
