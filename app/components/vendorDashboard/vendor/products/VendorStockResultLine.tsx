"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* One line of the result: a label, "9 to" and the number it becomes. */
export default function VendorStockResultLine({
  label,
  before,
  after,
  locale,
  divided = false,
}: {
  label: string;
  before: number;
  after: number;
  locale: Locale;
  divided?: boolean;
}) {
  const t = useTranslation("vendorProducts.adjust");

  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-4",
        divided && "border-t border-awning-cobalt/20 pt-3",
      )}
    >
      <span className="text-[0.95rem] font-semibold text-night-ink">{label}</span>
      <span className="tnum flex items-baseline gap-2">
        <span className="text-dusk-ink">
          {formatMessage(t.from, { count: formatNumber(before, locale) })}
        </span>
        <span className="font-heading text-[1.6rem] leading-none font-extrabold text-night-ink">
          {formatNumber(after, locale)}
        </span>
      </span>
    </div>
  );
}
