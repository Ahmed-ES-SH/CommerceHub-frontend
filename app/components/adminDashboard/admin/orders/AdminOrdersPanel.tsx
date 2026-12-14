import ListPagination from "@/app/components/global/ListPagination";
import AdminOrdersFilterRow from "@/app/components/adminDashboard/admin/orders/AdminOrdersFilterRow";
import AdminOrdersList from "@/app/components/adminDashboard/admin/orders/AdminOrdersList";
import AdminOrdersNoMatch from "@/app/components/adminDashboard/admin/orders/AdminOrdersNoMatch";
import AdminOrdersTable from "@/app/components/adminDashboard/admin/orders/AdminOrdersTable";
import { adminOrdersHref, type AdminOrdersFilters } from "@/app/helpers/dashboard/adminOrdersView";
import type { AdminOrdersAnswer } from "@/app/helpers/dashboard/getAdminOrders";
import { activeFilterCount } from "@/app/helpers/dashboard/vendorOrdersView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The filters with the number of orders they leave, and the orders. The
  table and the list hold the same rows: the room inside this panel, not the
  width of the window, decides which one shows, because the side menu takes
  its share of the window.
*/
export default function AdminOrdersPanel({
  locale,
  orders,
  filters,
  scenario,
}: {
  locale: Locale;
  orders: AdminOrdersAnswer;
  filters: AdminOrdersFilters;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOrders");
  const { data: rows, meta } = orders;
  const from = (meta.current_page - 1) * meta.per_page + 1;
  const count =
    activeFilterCount(filters) > 0
      ? formatPlural(t.count.filtered, orders.all_count, locale, {
          matching: formatNumber(meta.total, locale),
        })
      : formatPlural(t.count.all, orders.all_count, locale);

  return (
    <section
      aria-label={t.table.caption}
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <AdminOrdersFilterRow
        locale={locale}
        filters={filters}
        stores={orders.filter_stores}
        scenario={scenario}
        count={count}
      />
      {rows.length === 0 ? (
        <AdminOrdersNoMatch locale={locale} scenario={scenario} />
      ) : (
        <div className="@container">
          <AdminOrdersTable locale={locale} orders={rows} scenario={scenario} />
          <AdminOrdersList locale={locale} orders={rows} scenario={scenario} />
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) => adminOrdersHref(locale, filters, scenario, page)}
            labels={{
              variant: "compact",
              label: t.pagination.label,
              previous: t.pagination.previous,
              next: t.pagination.next,
              status: formatMessage(t.pagination.status, {
                from: formatNumber(from, locale),
                to: formatNumber(from + rows.length - 1, locale),
                total: formatNumber(meta.total, locale),
              }),
            }}
          />
        </div>
      )}
    </section>
  );
}
