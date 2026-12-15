"use client";

import { couponValue } from "@/app/helpers/dashboard/couponText";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponDiscount } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "10% off" or "$20.00 off"; the value keeps its own direction in Arabic. */
export default function VendorCouponDiscount({
  locale,
  coupon,
}: {
  locale: Locale;
  coupon: CouponDiscount;
}) {
  const t = useTranslation("coupons");
  return <>{richMessage(t.discount, { value: <bdi dir="ltr">{couponValue(coupon, locale)}</bdi> })}</>;
}
