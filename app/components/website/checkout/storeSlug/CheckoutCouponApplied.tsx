"use client";

import type { ReactNode } from "react";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/** The coupon in use: what it gives, and the way to take it off. */
export default function CheckoutCouponApplied({
  text,
  removeId,
  locked,
  onRemove,
}: {
  text: ReactNode;
  /** The id of the Remove button, which takes the focus once a code is accepted. */
  removeId: string;
  locked: boolean;
  onRemove: () => void;
}) {
  const t = useTranslation("checkout");

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <p className="min-w-0 font-semibold wrap-anywhere text-night-ink">{text}</p>
      <button
        type="button"
        id={removeId}
        onClick={onRemove}
        disabled={locked}
        className="min-h-12 px-2 font-semibold text-awning-cobalt underline underline-offset-4 disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-11"
      >
        {t.removeCoupon}
      </button>
    </div>
  );
}
