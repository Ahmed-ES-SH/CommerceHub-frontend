import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { canDrawBar, type HoldPart } from "@/app/helpers/dashboard/vendorBalanceView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

// One shade per part, the last one for "Later"; the bar needs no brand colour.
const SHADES = ["bg-ink-line", "bg-night-ink", "bg-ink-raised", "bg-ink-haze"] as const;

/*
  The bar of the money on hold, split by the day it comes off the hold (build
  notes 9). The bar is only a picture: the dates and amounts under it are the
  same facts in words, and they stay when a negative day means no bar can be
  drawn. The row mirrors in Arabic by itself.
*/
export default function VendorBalanceHoldBar({
  locale,
  parts,
}: {
  locale: Locale;
  parts: HoldPart[];
}) {
  const t = getTranslations(locale, "vendorBalance").pending;
  const drawn = canDrawBar(parts);
  const shade = (index: number) => SHADES[Math.min(index, SHADES.length - 1)];

  return (
    <div className="flex flex-col gap-2.5">
      {drawn && (
        <div aria-hidden="true" className="flex h-5 w-full gap-1 overflow-hidden rounded-full">
          {parts.map((part, index) => (
            <div
              key={part.date ?? "later"}
              className={cn("h-full", shade(index))}
              style={{ width: `${part.percent}%` }}
            />
          ))}
        </div>
      )}
      <ul aria-label={t.barLabel} className="flex flex-wrap gap-x-5 gap-y-2">
        {parts.map((part, index) => (
          <li key={part.date ?? "later"} className="flex items-center gap-1.5 text-[0.88rem]">
            {drawn && (
              <span
                aria-hidden="true"
                className={cn("size-2.5 shrink-0 rounded-full", shade(index))}
              />
            )}
            <span className="font-semibold">
              {part.date ? formatVendorDate(part.date, locale) : t.later}
            </span>
            <VendorBalanceAmount
              cents={part.cents}
              locale={locale}
              className="tnum font-bold"
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
