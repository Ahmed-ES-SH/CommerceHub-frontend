"use client";

import Money from "@/app/components/global/Money";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponTotalLine } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderTotals } from "@/app/lib/global/orderTypes";

/* One amount of a cart with a coupon: the minus stays in front of the discount, and no shipping reads "Free". */
export default function VendorCouponTotalValue({
  locale,
  totals,
  line,
}: {
  locale: Locale;
  totals: OrderTotals;
  line: CouponTotalLine;
}) {
  const t = useTranslation("coupons.preview");
  const cents = totals[line];

  if (line === "shipping_cents" && cents === 0) return <>{t.free}</>;
  if (line === "discount_cents" && cents > 0) {
    return (
      <bdi dir="ltr" className="font-bold text-awning-cobalt">
        −<Money cents={cents} locale={locale} />
      </bdi>
    );
  }
  return <Money cents={cents} locale={locale} />;
}
