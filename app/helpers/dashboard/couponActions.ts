import type { Coupon, CouponStatus } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export type CouponActionKey = "edit" | "view" | "extend" | "raise" | "turnOff" | "turnOn";

export type CouponRowAction =
  | { kind: "link"; key: Exclude<CouponActionKey, "turnOff" | "turnOn">; href: string }
  | { kind: "toggle"; key: "turnOff" | "turnOn" };

/*
  What the seller can do with a coupon, by where it stands. An expired coupon
  offers to extend its end date, a full one to raise its limit; a suspended
  store only looks. Deleting is in the row menu, unused only; an expired or
  full coupon that is on can also be turned off there.
*/
export function couponRowActions(
  locale: Locale,
  coupon: Coupon,
  status: CouponStatus,
  readOnly: boolean,
): CouponRowAction[] {
  const edit = routes.vendor.coupon(locale, coupon.id);
  if (readOnly) return [{ kind: "link", key: "view", href: edit }];
  if (status === "active" || status === "scheduled") {
    return [
      { kind: "link", key: "edit", href: edit },
      { kind: "toggle", key: "turnOff" },
    ];
  }
  if (status === "expired") return [{ kind: "link", key: "extend", href: `${edit}#coupon-end` }];
  if (status === "limit_reached") return [{ kind: "link", key: "raise", href: `${edit}#coupon-limit` }];
  return [
    { kind: "link", key: "edit", href: edit },
    { kind: "toggle", key: "turnOn" },
  ];
}

export type CouponMenuAction = "delete" | "turnOff";

/** What the row menu holds: Delete for an unused coupon, Turn off for an expired or full one still on. */
export function couponMenuActions(
  coupon: Coupon,
  status: CouponStatus,
  readOnly: boolean,
): CouponMenuAction[] {
  if (readOnly) return [];
  const actions: CouponMenuAction[] = [];
  if (coupon.is_active && (status === "expired" || status === "limit_reached")) {
    actions.push("turnOff");
  }
  if (coupon.used_count === 0) actions.push("delete");
  return actions;
}
