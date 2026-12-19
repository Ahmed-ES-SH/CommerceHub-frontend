import AdminPayoutsFilter from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsFilter";
import AdminPayoutsNone from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsNone";
import AdminPayoutsRecordedList from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecordedList";
import AdminPayoutsRecordedTable from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecordedTable";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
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
  const { rows } = payoutsOnPage(answer, recorded);

  return (
    <section aria-labelledby="payouts-recorded-title" className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="payouts-recorded-title" className="text-[1.15rem] leading-tight font-bold text-night-ink">
          {t.list.title}
        </h2>
        <div className="max-sm:w-full sm:shrink-0">
          <AdminPayoutsFilter locale={locale} stores={stores} chosenStore={filterStore} scenario={scenario} />
        </div>
      </div>
      <DashboardListFrame
        className="@container"
        pagination={
          rows.length > 0 ? (
            <ListPagination
              className="mt-0"
              current={meta.current_page}
              last={meta.last_page}
              hrefFor={(page) => payoutsHref(locale, filterStore?.slug ?? null, scenario, page)}
              labels={{
                variant: "numbered",
                label: t.pagination.label,
                previous: t.pagination.previous,
                next: t.pagination.next,
                pageLabel: (page) => ({
                  text: formatNumber(page, locale),
                  ariaLabel: formatMessage(t.pagination.page, { page: formatNumber(page, locale) }),
                }),
              }}
            />
          ) : undefined
        }
      >
        {rows.length === 0 ? (
          <AdminPayoutsNone locale={locale} filterStore={filterStore} scenario={scenario} />
        ) : (
          <>
            <AdminPayoutsRecordedTable locale={locale} payouts={rows} scenario={scenario} />
            <AdminPayoutsRecordedList locale={locale} payouts={rows} scenario={scenario} />
          </>
        )}
      </DashboardListFrame>
    </section>
  );
}
