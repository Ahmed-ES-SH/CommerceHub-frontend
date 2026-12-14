import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceAvailability from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAvailability";
import VendorBalanceEntryKind from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceEntryKind";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  The history as a table, for the wide screens (build notes 9). The phones
  read the same entries as a list. The order total and the fee belong to a
  sale only; a refund or a payout leaves them as a dash.
*/
export default function VendorBalanceTable({
  locale,
  entries,
}: {
  locale: Locale;
  entries: VendorLedgerEntry[];
}) {
  const t = getTranslations(locale, "vendorBalance").history;
  const head = "py-2 text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";
  const none = <span className="text-dusk-ink">—</span>;

  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full border-collapse border-t-2 border-night-ink text-start">
        <caption className="sr-only">{t.tableCaption}</caption>
        <thead>
          <tr className="h-12 border-b border-kerb-line">
            <th scope="col" className={cn(head, "pe-3 text-start")}>
              {t.columns.date}
            </th>
            <th scope="col" className={cn(head, "px-3 text-start")}>
              {t.columns.entry}
            </th>
            <th scope="col" className={cn(head, "px-3 text-end")}>
              {t.columns.orderTotal}
            </th>
            <th scope="col" className={cn(head, "px-3 text-end")}>
              {t.columns.fee}
            </th>
            <th scope="col" className={cn(head, "px-3 text-end")}>
              {t.columns.amount}
            </th>
            <th scope="col" className={cn(head, "ps-5 pe-3 text-start")}>
              {t.columns.available}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {entries.map((entry) => (
            <tr key={entry.id} className="min-h-[72px]">
              <td className="tnum py-2.5 pe-3 text-[0.92rem] whitespace-nowrap text-night-ink">
                {formatVendorDate(entry.created_at, locale)}
              </td>
              <td className="px-3 py-2.5">
                <VendorBalanceEntryKind locale={locale} entry={entry} />
              </td>
              <td className="tnum px-3 py-2.5 text-end text-[0.95rem] whitespace-nowrap text-night-ink">
                {entry.order_total_cents === null ? (
                  none
                ) : (
                  <VendorBalanceAmount cents={entry.order_total_cents} locale={locale} />
                )}
              </td>
              <td className="tnum px-3 py-2.5 text-end text-[0.95rem] whitespace-nowrap text-dusk-ink">
                {entry.platform_fee_cents === null ? (
                  none
                ) : (
                  <VendorBalanceAmount cents={-entry.platform_fee_cents} locale={locale} />
                )}
              </td>
              <td className="tnum px-3 py-2.5 text-end text-[0.95rem] font-bold whitespace-nowrap text-night-ink">
                <VendorBalanceAmount cents={entry.amount_cents} locale={locale} showPlus />
              </td>
              <td className="py-2.5 ps-5 pe-3">
                <VendorBalanceAvailability locale={locale} entry={entry} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
