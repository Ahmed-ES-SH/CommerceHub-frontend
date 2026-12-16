import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import ListPagination from "@/app/components/global/ListPagination";
import ListSearchField from "@/app/components/global/ListSearchField";
import VendorOrderCards from "@/app/components/vendorDashboard/shared/VendorOrderCards";
import VendorOrderTable from "@/app/components/vendorDashboard/shared/VendorOrderTable";
import VendorOrdersFilters from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersFilters";
import VendorOrdersNoResults from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersNoResults";
import type { VendorOrderList } from "@/app/helpers/dashboard/getVendorOrders";
import {
  NO_FILTERS,
  orderSortLinks,
  ordersHref,
  type OrderFilters,
  type OrderSort,
} from "@/app/helpers/dashboard/vendorOrdersView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The search, the three filters, the count, the table or the cards, and the
  pages (build notes 7). A search or a filter that matches nothing says so
  and offers the way back to every order; the toolbar stays mounted, so the
  search field never loses what was typed.
*/
export default function VendorOrdersPanel({
  locale,
  list,
  filters,
  q,
  sort,
  scenario,
}: {
  locale: Locale;
  list: VendorOrderList;
  filters: OrderFilters;
  q: string;
  sort: OrderSort | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorOrders");
  const { meta } = list;
  const { order: orderSort, total: totalSort } = orderSortLinks(locale, {
    filters,
    q,
    sort,
    scenario,
  });

  return (
    <DashboardListFrame
      label={t.heading.title}
      toolbar={
        <>
          <ListSearchField
            action={routes.vendor.orders(locale)}
            label={t.filters.searchLabel}
            placeholder={t.filters.searchPlaceholder}
            className="min-w-0 flex-1 md:max-w-72"
          />
          <VendorOrdersFilters
            locale={locale}
            filters={filters}
            q={q}
            sort={sort}
            scenario={scenario}
          />
          <p aria-live="polite" className="tnum ms-auto text-sm text-dusk-ink max-md:w-full max-md:text-end">
            {formatPlural(t.filters.total, meta.total, locale)}
          </p>
        </>
      }
      pagination={
        list.data.length > 0 ? (
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) =>
              ordersHref(locale, { filters, q, sort, page, scenario })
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
      {list.data.length === 0 ? (
        <VendorOrdersNoResults
          locale={locale}
          term={q}
          clearHref={ordersHref(locale, {
            filters: NO_FILTERS,
            q: "",
            sort,
            scenario,
          })}
        />
      ) : (
        <>
          <VendorOrderTable
            locale={locale}
            orders={list.data}
            sort={{ order: orderSort, total: totalSort }}
          />
          <VendorOrderCards locale={locale} orders={list.data} />
        </>
      )}
    </DashboardListFrame>
  );
}
