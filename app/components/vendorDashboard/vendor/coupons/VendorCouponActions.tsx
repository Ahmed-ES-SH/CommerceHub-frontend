"use client";

import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  What the seller can do with a coupon (build notes 20). "Delete" stands only
  on a coupon without uses, and a suspended store can only look. While the
  switch waits it is aria-disabled and not disabled, so it keeps the focus.
*/
export default function VendorCouponActions({
  locale,
  coupon,
  layout,
  readOnly,
  busy,
  onToggle,
  onDelete,
}: {
  locale: Locale;
  coupon: Coupon;
  /** "row" in the table; "stack" in the list: two side by side, "Delete" under them. */
  layout: "row" | "stack";
  readOnly: boolean;
  busy: boolean;
  onToggle: (coupon: Coupon) => void;
  onDelete: (coupon: Coupon) => void;
}) {
  const t = useTranslation("coupons.actions");
  const toggleLabel = coupon.is_active ? t.turnOff : t.turnOn;
  const openLabel = readOnly ? t.view : t.edit;

  return (
    <div className={layout === "row" ? "flex justify-end gap-1.5" : "grid grid-cols-2 gap-2.5"}>
      <PillLink
        variant="lineSmall"
        href={routes.vendor.coupon(locale, coupon.id)}
        data-coupon-edit={coupon.id}
        aria-label={`${openLabel} ${coupon.code}`}
        className={cn("min-h-11", readOnly && layout === "stack" && "col-span-2")}
      >
        {openLabel}
      </PillLink>
      {!readOnly && (
        <PillButton
          variant="lineSmall"
          aria-label={`${toggleLabel} ${coupon.code}`}
          aria-disabled={busy}
          onClick={() => onToggle(coupon)}
          className="min-h-11"
        >
          {toggleLabel}
        </PillButton>
      )}
      {!readOnly && coupon.used_count === 0 && (
        <PillButton
          variant="lineSmall"
          aria-label={`${t.delete} ${coupon.code}`}
          aria-disabled={busy}
          onClick={() => onDelete(coupon)}
          className={cn(
            "min-h-11 border-error-brick text-error-brick hover:bg-error-brick",
            layout === "stack" && "col-span-2",
          )}
        >
          {t.delete}
        </PillButton>
      )}
    </div>
  );
}
