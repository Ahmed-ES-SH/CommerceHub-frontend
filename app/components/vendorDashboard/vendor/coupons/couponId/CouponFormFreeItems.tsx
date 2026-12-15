"use client";

import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponDiscount } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { SHIPPING_FEE_CENTS } from "@/app/lib/global/shipping";

/* A hint, not an error: the discount can cover the whole cart (build notes 20). */
export default function CouponFormFreeItems({
  locale,
  discount,
}: {
  locale: Locale;
  discount: CouponDiscount;
}) {
  const t = useTranslation("couponForm.discount");
  const shipping = <Money cents={SHIPPING_FEE_CENTS} locale={locale} />;

  if (discount.type === "percentage") return <>{richMessage(t.free, { shipping })}</>;
  return (
    <>
      {richMessage(t.freeUpTo, {
        amount: <Money cents={discount.amount_cents} locale={locale} />,
        shipping,
      })}
    </>
  );
}
