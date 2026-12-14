import ListPagination from "@/app/components/global/ListPagination";
import VendorBalanceFilters from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceFilters";
import VendorBalanceList from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceList";
import VendorBalanceTable from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceTable";
import type { VendorLedgerList } from "@/app/helpers/dashboard/getVendorLedger";
import { balanceHref } from "@/app/helpers/dashboard/vendorBalanceView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { VendorLedgerType } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The balance history (build notes 9): the filters, the entries as a table or
  a list, and the pages. The type and the page live in the address. A type
  with no entries says so in words instead of showing an empty table.
*/
export default function VendorBalanceHistory({
  locale,
  history,
  type,
  scenario,
}: {
  locale: Locale;
  history: VendorLedgerList;
  type: VendorLedgerType | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorBalance").history;
  const { data, meta } = history;
  const from = (meta.current_page - 1) * meta.per_page + 1;

  return (
    <section
      aria-labelledby="balance-history"
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="balance-history" className="text-[1.4rem] font-bold text-night-ink">
          {t.title}
        </h2>
        <VendorBalanceFilters locale={locale} type={type} scenario={scenario} />
      </div>

      {data.length === 0 ? (
        <p className="text-[0.98rem] text-dusk-ink">{t.empty[type ?? "sale"]}</p>
      ) : (
        <>
          <VendorBalanceTable locale={locale} entries={data} />
          <VendorBalanceList locale={locale} entries={data} />
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) => balanceHref(locale, { type, page }, scenario)}
            labels={{
              variant: "compact",
              label: t.pagination.label,
              previous: t.pagination.previous,
              next: t.pagination.next,
              status: formatMessage(t.pagination.status, {
                from: formatNumber(from, locale),
                to: formatNumber(from + data.length - 1, locale),
                total: formatNumber(meta.total, locale),
              }),
            }}
          />
        </>
      )}
    </section>
  );
}
