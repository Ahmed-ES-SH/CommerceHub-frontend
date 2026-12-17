import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import ListFilterPills from "@/app/components/global/ListFilterPills";
import ListPagination from "@/app/components/global/ListPagination";
import VendorBalanceList from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceList";
import VendorBalanceTable from "@/app/components/vendorDashboard/vendor/balance/VendorBalanceTable";
import type { VendorLedgerList } from "@/app/helpers/dashboard/getVendorLedger";
import {
  balanceHref,
  balanceSortLinks,
  type BalanceSort,
} from "@/app/helpers/dashboard/vendorBalanceView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { vendorLedgerTypes, type VendorLedgerType } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

const FILTERS: (VendorLedgerType | null)[] = [null, ...vendorLedgerTypes];

/*
  The balance history (build notes 9): the filter pills with their counts,
  the sortable entries as a table or a list, and the numbered pages. The
  counts are over every entry, whatever the filter. The type, sort and page
  live in the address.
*/
export default function VendorBalanceHistory({
  locale,
  history,
  type,
  sort,
  scenario,
}: {
  locale: Locale;
  history: VendorLedgerList;
  type: VendorLedgerType | null;
  sort: BalanceSort | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorBalance").history;
  const { data, meta, counts } = history;
  const allCount = counts.sale + counts.refund + counts.payout;
  const sortLinks = balanceSortLinks(locale, { type, sort, scenario });

  const pills = FILTERS.map((filter) => ({
    key: filter ?? "all",
    label: t.filters[filter ?? "all"],
    count: formatNumber(filter === null ? allCount : counts[filter], locale),
    href: balanceHref(locale, { type: filter, sort }, scenario),
    current: filter === type,
  }));

  return (
    <div className="flex flex-col gap-4">
      <h2 id="balance-history" className="text-[1.4rem] font-bold text-night-ink">
        {t.title}
      </h2>
      <DashboardListFrame
        label={t.title}
        toolbar={<ListFilterPills label={t.filters.label} items={pills} />}
        pagination={
          data.length > 0 ? (
            <ListPagination
              current={meta.current_page}
              last={meta.last_page}
              hrefFor={(page) => balanceHref(locale, { type, sort, page }, scenario)}
              labels={{
                variant: "numbered",
                label: t.pagination.label,
                previous: t.pagination.previous,
                next: t.pagination.next,
                pageLabel: (page) => ({
                  text: formatNumber(page, locale),
                  ariaLabel: formatMessage(t.pagination.page, {
                    page: formatNumber(page, locale),
                  }),
                }),
              }}
              className="mt-0"
            />
          ) : undefined
        }
      >
        {data.length === 0 ? (
          <p className="py-4 text-[0.98rem] text-dusk-ink">{t.empty[type ?? "sale"]}</p>
        ) : (
          <>
            <VendorBalanceTable locale={locale} entries={data} sortLinks={sortLinks} />
            <VendorBalanceList locale={locale} entries={data} />
          </>
        )}
      </DashboardListFrame>
    </div>
  );
}
