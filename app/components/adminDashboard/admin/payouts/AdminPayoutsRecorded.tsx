import AdminPayoutsFilter from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsFilter";
import AdminPayoutsNone from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsNone";
import AdminPayoutsPanel from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsPanel";
import AdminPayoutsRecordedList from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecordedList";
import AdminPayoutsRecordedTable from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecordedTable";
import ListPagination from "@/app/components/global/ListPagination";
import { payoutsHref, payoutsOnPage } from "@/app/helpers/dashboard/adminPayoutsView";
import type { AdminPayoutsAnswer } from "@/app/helpers/dashboard/getAdminPayouts";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutRow, AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "Recorded payouts", newest first, of every store or of the one in the address. */
export default function AdminPayoutsRecorded({
  locale,
  answer,
  recorded,
  stores,
  scenario,
}: {
  locale: Locale;
  answer: AdminPayoutsAnswer;
  /** The payouts recorded since the page was loaded. */
  recorded: AdminPayoutRow[];
  stores: AdminPayoutStore[];
  scenario: string;
}) {
  const t = useTranslation("payouts");
  const { meta, filter_store: filterStore } = answer;
  const { rows, from, to, total } = payoutsOnPage(answer, recorded);

  return (
    <AdminPayoutsPanel
      id="payouts-recorded-title"
      title={t.list.title}
      aside={<AdminPayoutsFilter locale={locale} stores={stores} chosenStore={filterStore} scenario={scenario} />}
    >
      {rows.length === 0 ? (
        <AdminPayoutsNone locale={locale} filterStore={filterStore} scenario={scenario} />
      ) : (
        <>
          <AdminPayoutsRecordedTable locale={locale} payouts={rows} scenario={scenario} />
          <AdminPayoutsRecordedList locale={locale} payouts={rows} scenario={scenario} />
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) => payoutsHref(locale, filterStore?.slug ?? null, scenario, page)}
            labels={{
              variant: "compact",
              label: t.pagination.label,
              previous: t.pagination.previous,
              next: t.pagination.next,
              status: formatMessage(t.pagination.status, {
                from: formatNumber(from, locale),
                to: formatNumber(to, locale),
                total: formatNumber(total, locale),
              }),
            }}
          />
        </>
      )}
    </AdminPayoutsPanel>
  );
}
