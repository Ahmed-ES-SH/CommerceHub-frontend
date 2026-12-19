import AdminOrdersFilterRow from "@/app/components/adminDashboard/admin/orders/AdminOrdersFilterRow";
import AdminOrdersList from "@/app/components/adminDashboard/admin/orders/AdminOrdersList";
import AdminOrdersNoMatch from "@/app/components/adminDashboard/admin/orders/AdminOrdersNoMatch";
import AdminOrdersStatesHelp from "@/app/components/adminDashboard/admin/orders/AdminOrdersStatesHelp";
import AdminOrdersTable from "@/app/components/adminDashboard/admin/orders/AdminOrdersTable";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import ListPagination from "@/app/components/global/ListPagination";
import ListSearchField from "@/app/components/global/ListSearchField";
import {
  activeAdminFilterCount,
  adminOrderSortLinks,
  adminOrdersHref,
  ORDERS_COUNT_ID,
  type AdminOrdersFilters,
} from "@/app/helpers/dashboard/adminOrdersView";
import type { AdminOrdersAnswer } from "@/app/helpers/dashboard/getAdminOrders";
import type { OrderSort } from "@/app/helpers/dashboard/vendorOrdersView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The search, filters, live count, sortable table or phone list, and pages of every store's orders. */
export default function AdminOrdersPanel({
  locale,
  orders,
  filters,
  q,
  sort,
  scenario,
}: {
  locale: Locale;
  orders: AdminOrdersAnswer;
  filters: AdminOrdersFilters;
  q: string;
  sort: OrderSort | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOrders");
  const { data: rows, meta } = orders;
  const count =
    activeAdminFilterCount(filters) > 0 || q
      ? formatPlural(t.count.filtered, orders.all_count, locale, {
          matching: formatNumber(meta.total, locale),
        })
      : formatPlural(t.count.all, orders.all_count, locale);
  const sortLinks = adminOrderSortLinks(locale, { filters, q, sort, scenario });

  return (
    <>
      <DashboardListFrame
        label={t.table.caption}
        className="@container"
        toolbar={
          <>
            <ListSearchField
              action={routes.admin.orders(locale)}
              label={t.filters.searchLabel}
              placeholder={t.filters.searchPlaceholder}
              className="min-w-0 flex-1 md:max-w-72"
            />
            <AdminOrdersFilterRow
              locale={locale}
              filters={filters}
              stores={orders.filter_stores}
              q={q}
              sort={sort}
              scenario={scenario}
            />
            <p
              id={ORDERS_COUNT_ID}
              tabIndex={-1}
              aria-live="polite"
              className="tnum ms-auto text-sm text-dusk-ink outline-none max-md:w-full max-md:text-end"
            >
              {count}
            </p>
          </>
        }
        pagination={
          rows.length > 0 ? (
            <ListPagination
              current={meta.current_page}
              last={meta.last_page}
              hrefFor={(page) =>
                adminOrdersHref(locale, { filters, q, sort, page, scenario })
              }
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
        {rows.length === 0 ? (
          <AdminOrdersNoMatch locale={locale} sort={sort} scenario={scenario} />
        ) : (
          <>
            <AdminOrdersStatesHelp />
            <AdminOrdersTable locale={locale} orders={rows} scenario={scenario} sort={sortLinks} />
            <AdminOrdersList locale={locale} orders={rows} scenario={scenario} />
          </>
        )}
      </DashboardListFrame>
    </>
  );
}
