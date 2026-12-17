"use client";

import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import VendorCouponRowMenu from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponRowMenu";
import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import { couponMenuActions, couponRowActions } from "@/app/helpers/dashboard/couponActions";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What the seller can do with a coupon (build notes 20). The actions follow
  its status; the menu holds Delete for an unused coupon and Turn off for an
  expired or full coupon that is still on. A suspended store can only look.
  While the switch waits it is aria-disabled and not disabled, so it keeps
  the focus.
*/
export default function VendorCouponActions({
  locale,
  coupon,
  now,
  layout,
  readOnly,
  busy,
  onToggle,
  onToggleFromMenu,
  onDelete,
}: {
  locale: Locale;
  coupon: Coupon;
  now: string;
  /** "row" in the table; "stack" in the list. */
  layout: "row" | "stack";
  readOnly: boolean;
  busy: boolean;
  onToggle: (coupon: Coupon) => void;
  onToggleFromMenu: (coupon: Coupon) => void;
  onDelete: (coupon: Coupon) => void;
}) {
  const t = useTranslation("coupons.actions");
  const status = couponStatus(coupon, now);
  const actions = couponRowActions(locale, coupon, status, readOnly);
  const menuActions = couponMenuActions(coupon, status, readOnly);

  return (
    <div className={layout === "row" ? "flex justify-end gap-1.5" : "flex items-center gap-2"}>
      {actions.map((action) =>
        action.kind === "link" ? (
          <PillLink
            key={action.key}
            variant="lineSmall"
            href={action.href}
            data-coupon-edit={coupon.id}
            aria-label={`${t[action.key]} ${coupon.code}`}
            className="min-h-11"
          >
            {t[action.key]}
          </PillLink>
        ) : (
          <PillButton
            key="toggle"
            variant="lineSmall"
            aria-label={`${t[action.key]} ${coupon.code}`}
            aria-disabled={busy}
            onClick={() => onToggle(coupon)}
            className="min-h-11"
          >
            {t[action.key]}
          </PillButton>
        ),
      )}
      {menuActions.length > 0 && (
        <div className={layout === "stack" ? "ms-auto" : undefined}>
          <VendorCouponRowMenu
            locale={locale}
            coupon={coupon}
            menuActions={menuActions}
            busy={busy}
            onToggle={onToggleFromMenu}
            onDelete={onDelete}
          />
        </div>
      )}
    </div>
  );
}
