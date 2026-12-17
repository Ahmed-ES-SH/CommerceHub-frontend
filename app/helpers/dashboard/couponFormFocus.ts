/*
  The element ids of the coupon form, in page order: the focus goes to the
  first field with an error.
*/

export const couponFormHeadingId = "coupon-form-heading";

export const couponFieldIds = {
  code: "coupon-code",
  // One value at a time: the type decides which.
  percent: "coupon-percent",
  amountCents: "coupon-amount",
  minSubtotalCents: "coupon-minimum",
  startDay: "coupon-start",
  endDay: "coupon-end",
  usageLimit: "coupon-limit",
  isActive: "coupon-active",
} as const;

/** Must keep its identity, so it lives outside the hook (useFocusRequest). */
export function focusCouponField(id: string): void {
  document.getElementById(id)?.focus();
}
