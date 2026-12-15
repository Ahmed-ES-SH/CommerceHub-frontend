"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponTotalLine } from "@/app/lib/dashboard/couponTypes";

/** The lines above the total, in the order of the checkout page, with their names. */
export function useCouponTotalLines(): { line: CouponTotalLine; label: string }[] {
  const t = useTranslation("coupons.preview");
  return [
    { line: "subtotal_cents", label: t.subtotal },
    { line: "discount_cents", label: t.discount },
    { line: "shipping_cents", label: t.shipping },
    { line: "tax_cents", label: t.tax },
  ];
}
