"use client";

import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import VendorCouponRowMenu from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponRowMenu";
import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import { couponMenuActions, couponRowActions } from "@/app/helpers/dashboard/couponActions";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  What the seller can do with a coupon (build notes 20). The actions follow
  its status; the menu holds Delete for an unused coupon and Turn off for an
  expired or full coupon that is still on. A suspended store can only look.
  In the table the buttons fill one fixed width and the menu keeps its place
  when it is empty, so the edges line up from row to row.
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
  const inRow = layout === "row";
  const pill = inRow ? cn("px-2", actions.length === 1 && "col-span-2") : "min-h-11";

  return (
    <div className={cn("flex items-center", inRow ? "w-max gap-1" : "gap-2")}>
      <div className={inRow ? "grid w-36 grid-cols-[3.5rem_1fr] gap-1.5" : "contents"}>
        {actions.map((action) =>
          action.kind === "link" ? (
            <PillLink
              key={action.key}
              variant="lineSmall"
              href={action.href}
              data-coupon-edit={coupon.id}
              aria-label={`${t[action.key]} ${coupon.code}`}
              className={pill}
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
              className={pill}
            >
              {t[action.key]}
            </PillButton>
          ),
        )}
      </div>
      {!readOnly && (
        <div className={inRow ? "w-11 shrink-0" : "ms-auto"}>
          {menuActions.length > 0 && (
            <VendorCouponRowMenu
              locale={locale}
              coupon={coupon}
              menuActions={menuActions}
              busy={busy}
              onToggle={onToggleFromMenu}
              onDelete={onDelete}
            />
          )}
        </div>
      )}
    </div>
  );
}
