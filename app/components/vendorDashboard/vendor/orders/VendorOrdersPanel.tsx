import ListPagination from "@/app/components/global/ListPagination";
import VendorOrdersFilters from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersFilters";
import VendorOrdersList from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersList";
import VendorOrdersNoResults from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersNoResults";
import VendorOrdersTable from "@/app/components/vendorDashboard/vendor/orders/VendorOrdersTable";
import type { VendorOrderList } from "@/app/helpers/dashboard/getVendorOrders";
import { ordersHref, type OrderFilters } from "@/app/helpers/dashboard/vendorOrdersView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The filters, the number of orders that match them, the table or the list,
  and the pages (build notes 7). A filter that matches nothing says so and
  offers to clear itself; the filters stay, so the seller can change one.
*/
export default function VendorOrdersPanel({
  locale,
  list,
  filters,
  scenario,
}: {
  locale: Locale;
  list: VendorOrderList;
  filters: OrderFilters;
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorOrders");
  const { meta } = list;
  const from = (meta.current_page - 1) * meta.per_page + 1;
  const to = from + list.data.length - 1;
  const noFilters = { status: null, payment: null, delivery: null };

  return (
    <section
      aria-label={t.heading.title}
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="min-w-0 flex-1">
          <VendorOrdersFilters locale={locale} filters={filters} scenario={scenario} />
        </div>
        <p
          aria-live="polite"
          className="tnum font-heading text-[1.5rem] leading-none font-extrabold whitespace-nowrap text-night-ink md:pb-3"
        >
          {formatPlural(t.filters.total, meta.total, locale)}
        </p>
      </div>
      {list.data.length === 0 ? (
        <VendorOrdersNoResults locale={locale} clearHref={ordersHref(locale, noFilters, 1, scenario)} />
      ) : (
        <>
          <VendorOrdersTable locale={locale} orders={list.data} />
          <VendorOrdersList locale={locale} orders={list.data} />
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) => ordersHref(locale, filters, page, scenario)}
            labels={{
              variant: "compact",
              label: t.pagination.label,
              previous: t.pagination.previous,
              next: t.pagination.next,
              status: formatMessage(t.pagination.status, {
                from: formatNumber(from, locale),
                to: formatNumber(to, locale),
                total: formatNumber(meta.total, locale),
              }),
            }}
          />
        </>
      )}
    </section>
  );
}
