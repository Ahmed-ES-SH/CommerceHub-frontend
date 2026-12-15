/*
  Where the focus goes when a coupon's row or its button goes away. The table
  and the phones' list both stand in the page, so a row has two "Edit" links
  and only the one that is shown can take the focus.
*/

export const couponsHeadingId = "coupons-heading";

export type CouponFocus = { kind: "heading" } | { kind: "coupon"; id: string };

/** Must keep its identity, so it lives outside the hook (useFocusRequest). */
export function focusCouponTarget(target: CouponFocus): void {
  const links =
    target.kind === "coupon"
      ? document.querySelectorAll<HTMLElement>(`[data-coupon-edit="${CSS.escape(target.id)}"]`)
      : [];
  const shown = Array.from(links).find((link) => link.offsetParent !== null);
  (shown ?? document.getElementById(couponsHeadingId))?.focus();
}
