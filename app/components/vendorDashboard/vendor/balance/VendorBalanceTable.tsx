import SortableColumnHeader from "@/app/components/global/SortableColumnHeader";
import VendorBalanceAmount from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceAmount";
import VendorBalanceEntryKind from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceEntryKind";
import VendorBalanceStatus from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceStatus";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import type { BalanceSortLinks } from "@/app/helpers/dashboard/vendorBalanceView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerEntry } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  The history as a table, from lg up (build notes 9). The phones and tablets
  read the same entries as a list. Date and Amount sort through their headers;
  the status column is the last one.
*/
export default function VendorBalanceTable({
  locale,
  entries,
  sortLinks,
}: {
  locale: Locale;
  entries: VendorLedgerEntry[];
  sortLinks: BalanceSortLinks;
}) {
  const t = getTranslations(locale, "vendorBalance").history;
  const head = "py-2 text-sm font-semibold whitespace-nowrap text-dusk-ink";

  return (
    <div className="hidden lg:block">
      <table className="w-full border-collapse text-start">
        <caption className="sr-only">{t.tableCaption}</caption>
        <thead>
          <tr className="h-12 border-b border-kerb-line">
            <SortableColumnHeader
              label={t.columns.date}
              href={sortLinks.date.href}
              direction={sortLinks.date.direction}
              next={sortLinks.date.next}
              className="ps-0 pe-3"
            />
            <th scope="col" className={cn(head, "px-3 text-start")}>
              {t.columns.entry}
            </th>
            <SortableColumnHeader
              label={t.columns.amount}
              href={sortLinks.amount.href}
              direction={sortLinks.amount.direction}
              next={sortLinks.amount.next}
              align="end"
            />
            <th scope="col" className={cn(head, "ps-5 pe-3 text-start")}>
              {t.columns.status}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {entries.map((entry) => (
            <tr key={entry.id}>
              <td className="tnum align-middle py-3.5 pe-3 text-sm whitespace-nowrap text-night-ink">
                {formatVendorDate(entry.created_at, locale)}
              </td>
              <td className="align-middle px-3 py-3.5">
                <VendorBalanceEntryKind locale={locale} entry={entry} />
              </td>
              <td className="align-middle px-3 py-3.5 text-end">
                <VendorBalanceAmount
                  cents={entry.amount_cents}
                  locale={locale}
                  showPlus
                  className="tnum text-[0.95rem] font-bold whitespace-nowrap text-night-ink"
                />
              </td>
              <td className="align-middle py-3.5 ps-5 pe-3">
                <VendorBalanceStatus locale={locale} entry={entry} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
