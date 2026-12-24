import { ChevronDown } from "lucide-react";
import Link from "next/link";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceEntryKind from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceEntryKind";
import VendorBalanceSentence from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceSentence";
import VendorBalanceStatus from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceStatus";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { vendorOrderSearchHref } from "@/app/helpers/dashboard/vendorOrderSearchHref";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The history as a list, for phones and tablets (build notes 9): the icon,
  kind and order on one line with the amount at the end, then the date and
  the status. A sale opens to show its order total and fee.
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
    <ul className="flex flex-col divide-y divide-kerb-line lg:hidden">
      {entries.map((entry) => {
        const split =
          entry.order_total_cents !== null && entry.platform_fee_cents !== null
            ? { total: entry.order_total_cents, fee: entry.platform_fee_cents }
            : null;
        const row = (
          <div className="flex flex-col gap-1.5 py-3">
            <div className="flex items-center justify-between gap-3">
              <VendorBalanceEntryKind locale={locale} entry={entry} linkOrder={!split} />
              <VendorBalanceAmount
                cents={entry.amount_cents}
                locale={locale}
                showPlus
                className="tnum shrink-0 text-[1.05rem] font-bold text-night-ink"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-dusk-ink">
              <span className="tnum">{formatVendorDate(entry.created_at, locale)}</span>
              <VendorBalanceStatus locale={locale} entry={entry} />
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
                <div className="flex flex-col gap-1 pb-3 text-sm text-dusk-ink">
                  {entry.order_number && (
                    <Link
                      href={vendorOrderSearchHref(locale, entry.order_number)}
                      className="tnum inline-flex items-center font-semibold text-awning-cobalt hover:underline pointer-coarse:min-h-11"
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
