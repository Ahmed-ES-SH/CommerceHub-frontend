"use client";

import { Copy } from "lucide-react";
import { isLongCouponCode } from "@/app/helpers/dashboard/couponText";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { useCopyCouponCode } from "@/app/hooks/dashboard/useCopyCouponCode";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/*
  The code as a small ticket that copies itself; it always reads left to right,
  also in Arabic. Anybody sits higher in its line than the text face, so the
  code drops 0.1em to share a line with the words beside it. A long code is
  smaller and wraps, at its hyphens first.
*/
export default function VendorCouponCode({ code, className }: { code: string; className?: string }) {
  const t = useTranslation("coupons.copy");
  const copy = useCopyCouponCode();
  const long = isLongCouponCode(code);

  return (
    <button
      type="button"
      onClick={() => void copy(code)}
      aria-label={formatMessage(t.label, { code })}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-md bg-pavement-deep px-2.5 py-1.5 font-heading text-[0.95rem] font-extrabold text-night-ink transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt",
        // The table (xl) needs a least width, or it squeezes a wrapped code to one letter a line.
        long && "max-w-full text-[0.85rem] xl:min-w-48",
        className,
      )}
    >
      <bdi
        dir="ltr"
        className={cn("relative top-[0.1em]", long ? "min-w-0 text-start wrap-anywhere" : "whitespace-nowrap")}
      >
        {code}
      </bdi>
      <Copy className="size-3.5 shrink-0 text-dusk-ink" aria-hidden="true" focusable="false" />
    </button>
  );
}
