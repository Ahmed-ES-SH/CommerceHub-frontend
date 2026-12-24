import AdminPayoutsFilter from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsFilter";
import AdminPayoutsNone from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsNone";
import AdminPayoutsRecordedList from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecordedList";
import AdminPayoutsRecordedTable from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecordedTable";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import ListPagination from "@/app/components/global/ListPagination";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutsAnswer } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* "Recorded payouts", newest first, of every store or of the one in the address. */
export default function AdminPayoutsRecorded({
  locale,
  answer,
  storeAddress,
}: {
  locale: Locale;
  answer: AdminPayoutsAnswer;
  storeAddress: string | null;
}) {
  const t = useTranslation("payouts");
  const { data: rows, meta, filter_store: filterStore } = answer;

  return (
    <section aria-labelledby="payouts-recorded-title" className="flex min-w-0 flex-col gap-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 id="payouts-recorded-title" className="text-[1.15rem] leading-tight font-bold text-night-ink">
          {t.list.title}
        </h2>
        <div className="max-sm:w-full sm:shrink-0">
          <AdminPayoutsFilter
            locale={locale}
            stores={answer.balances.map((balance) => balance.store)}
            chosenStore={filterStore}
            storeAddress={storeAddress}
          />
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
              hrefFor={(page) => routes.admin.payouts(locale, { store: filterStore?.slug, page })}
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
          <AdminPayoutsNone locale={locale} filterStore={filterStore} storeAddress={storeAddress} />
        ) : (
          <>
            <AdminPayoutsRecordedTable locale={locale} payouts={rows} />
            <AdminPayoutsRecordedList locale={locale} payouts={rows} />
          </>
        )}
      </DashboardListFrame>
    </section>
  );
}
