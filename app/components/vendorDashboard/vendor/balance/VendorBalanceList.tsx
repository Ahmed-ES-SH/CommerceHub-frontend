import { ChevronDown } from "lucide-react";
import Link from "next/link";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceAvailability from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAvailability";
import VendorBalanceEntryKind from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceEntryKind";
import VendorBalanceSentence from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSentence";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The history as a list, for the phones (build notes 9): the kind and the
  order, the amount at the end, the date and the hold on a second line. A
  sale opens to show its order total and its fee.
*/
export default function VendorBalanceList({
  locale,
  entries,
}: {
  locale: Locale;
  entries: VendorLedgerEntry[];
}) {
  const t = getTranslations(locale, "vendorBalance").history;

  return (
    <ul className="flex flex-col divide-y divide-kerb-line border-t-2 border-night-ink md:hidden">
      {entries.map((entry) => {
        const split =
          entry.order_total_cents !== null && entry.platform_fee_cents !== null
            ? { total: entry.order_total_cents, fee: entry.platform_fee_cents }
            : null;
        const row = (
          <div className="flex flex-col gap-2 py-3">
            <div className="flex items-center justify-between gap-3">
              <VendorBalanceEntryKind locale={locale} entry={entry} linkOrder={!split} />
              <VendorBalanceAmount
                cents={entry.amount_cents}
                locale={locale}
                showPlus
                className="tnum shrink-0 text-[1.05rem] font-bold text-night-ink"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-[0.88rem] text-dusk-ink">
              <span className="tnum">{formatVendorDate(entry.created_at, locale)}</span>
              <VendorBalanceAvailability locale={locale} entry={entry} />
            </div>
          </div>
        );

        return (
          <li key={entry.id}>
            {split ? (
              <details className="group">
                <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 [&::-webkit-details-marker]:hidden">
                  <div className="min-w-0 flex-1">{row}</div>
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 shrink-0 text-dusk-ink transition-transform group-open:rotate-180"
                  />
                </summary>
                <div className="flex flex-col gap-1 pb-3 text-[0.9rem] text-dusk-ink">
                  {entry.order_number && (
                    <Link
                      href={routes.vendor.order(locale, entry.order_number)}
                      className="tnum inline-flex min-h-11 items-center font-semibold text-awning-cobalt hover:underline"
                    >
                      <bdi>{entry.order_number}</bdi>
                    </Link>
                  )}
                  <p className="tnum flex flex-col gap-1">
                    <span>
                      <VendorBalanceSentence template={t.details.orderTotal} cents={split.total} locale={locale} />
                    </span>
                    <span>
                      <VendorBalanceSentence template={t.details.fee} cents={-split.fee} locale={locale} />
                    </span>
                  </p>
                </div>
              </details>
            ) : (
              row
            )}
          </li>
        );
      })}
    </ul>
  );
}
