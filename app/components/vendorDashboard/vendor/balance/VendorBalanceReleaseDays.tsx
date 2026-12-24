import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import type { ReleaseDay } from "@/app/helpers/dashboard/vendorBalanceView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The days the money on hold comes off the hold (build notes 9). A plain list:
  each day with its date and the amount under it. The list carries its own
  name for screen readers. These are UTC days, as the API groups them, so they
  are formatted as such and not in the seller's time zone.
*/
export default function VendorBalanceReleaseDays({
  locale,
  days,
}: {
  locale: Locale;
  days: ReleaseDay[];
}) {
  const t = getTranslations(locale, "vendorBalance").pending;

  return (
    <ul aria-label={t.releaseLabel} className="flex flex-wrap gap-x-6 gap-y-2">
      {days.map((day) => (
        <li key={day.date ?? "later"} className="flex flex-col">
          <span className="text-sm text-dusk-ink">
            {day.date ? formatVendorDate(day.date, locale) : t.later}
          </span>
          <VendorBalanceAmount
            cents={day.cents}
            locale={locale}
            className="tnum font-bold text-night-ink"
          />
        </li>
      ))}
    </ul>
  );
}
