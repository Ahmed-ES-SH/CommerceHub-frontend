"use client";

import { MoreHorizontal, Power, Trash2 } from "lucide-react";
import Menu from "@/app/components/ui/Menu";
import type { CouponMenuAction } from "@/app/helpers/dashboard/couponActions";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import { localeDirection, type Locale } from "@/app/lib/global/locales";

/* The "More" menu of a row: Delete for an unused coupon, Turn off for an expired or full one still on. */
export default function VendorCouponRowMenu({
  locale,
  coupon,
  menuActions,
  busy,
  onToggle,
  onDelete,
}: {
  locale: Locale;
  coupon: Coupon;
  menuActions: CouponMenuAction[];
  busy: boolean;
  onToggle: (coupon: Coupon) => void;
  onDelete: (coupon: Coupon) => void;
}) {
  const t = useTranslation("coupons.rowMenu");
  const actions = useTranslation("coupons.actions");
  const rows = menuActions.map((action) =>
    action === "delete"
      ? {
          id: "delete",
          label: actions.delete,
          icon: <Trash2 className="size-5" aria-hidden="true" focusable="false" />,
          disabled: busy,
          onSelect: () => onDelete(coupon),
          className: "text-error-brick",
        }
      : {
          id: "turnOff",
          label: actions.turnOff,
          icon: <Power className="size-5" aria-hidden="true" focusable="false" />,
          disabled: busy,
          onSelect: () => onToggle(coupon),
        },
  );

  return (
    <Menu
      label={formatMessage(t.label, { code: isolate(coupon.code) })}
      menuLabel={t.menuLabel}
      trigger={<MoreHorizontal className="size-5" aria-hidden="true" focusable="false" />}
      triggerClassName="inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-dusk-ink transition-colors duration-150 hover:bg-pavement-deep hover:text-night-ink"
      rows={rows}
      dir={localeDirection(locale)}
    />
  );
}
