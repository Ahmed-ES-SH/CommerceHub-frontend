"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* Copies a coupon code and tells the seller whether it landed on the clipboard. */
export function useCopyCouponCode() {
  const t = useTranslation("coupons.share");
  const { showToast } = useToast();

  async function copy(code: string) {
    const shown = isolate(code);
    try {
      await navigator.clipboard.writeText(code);
      showToast(formatMessage(t.copied, { code: shown }), null);
      return true;
    } catch {
      showToast(formatMessage(t.copyFailed, { code: shown }), null);
      return false;
    }
  }

  return copy;
}
