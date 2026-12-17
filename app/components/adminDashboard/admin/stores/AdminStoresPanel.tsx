import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import ListFilterPills from "@/app/components/global/ListFilterPills";
import ListPagination from "@/app/components/global/ListPagination";
import ListSearchField from "@/app/components/global/ListSearchField";
import AdminStoresFailure from "@/app/components/adminDashboard/admin/stores/AdminStoresFailure";
import AdminStoresList from "@/app/components/adminDashboard/admin/stores/AdminStoresList";
import AdminStoresNoMatch from "@/app/components/adminDashboard/admin/stores/AdminStoresNoMatch";
import AdminStoresTable from "@/app/components/adminDashboard/admin/stores/AdminStoresTable";
import { storeSort, storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getAdminStores } from "@/app/helpers/dashboard/getAdminStores";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import { firstValue } from "@/app/helpers/global/firstValue";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { storeStatuses, type StoreStatus } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

const FILTERS: (StoreStatus | null)[] = [null, "pending", "active", "suspended", "rejected"];

/* Every store, with the search, status filter, sort and page from the address. */
export default async function AdminStoresPanel({
  locale,
  address,
  scenario,
  q,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
  q: string;
}) {
  const t = getTranslations(locale, "adminStores");
  const status = filterValue(firstValue(address.status), storeStatuses);
  const sort = storeSort(firstValue(address.sort));
  let list: Awaited<ReturnType<typeof getAdminStores>>;
  try {
    list = await getAdminStores({
      ...address,
      status: status ?? undefined,
      q,
      sort: sort ?? undefined,
      page: firstValue(address.page),
    });
  } catch (error) {
    console.error(error);
    return <AdminStoresFailure part="list" />;
  }

  const { data: stores, counts, meta } = list;
  // The counts follow the search, so only an unsearched zero means there are no stores at all.
  if (counts.all === 0 && !q) {
    return (
      <section className="flex min-w-0 flex-col gap-1.5 border-t-2 border-night-ink pt-4 text-night-ink">
        <h2 className="text-[1.15rem] leading-tight font-bold">{t.none.title}</h2>
        <p className="text-sm text-dusk-ink">{t.none.text}</p>
      </section>
    );
  }

  return (
    <DashboardListFrame
      label={t.all.title}
      toolbar={
        <>
          <ListSearchField
            action={routes.admin.stores(locale)}
            label={t.search.label}
            placeholder={t.search.placeholder}
            className="min-w-[16rem] flex-1 md:max-w-72"
          />
          <ListFilterPills
            label={t.filters.label}
            items={FILTERS.map((filter) => ({
              key: filter ?? "all",
              label: t.filters[filter ?? "all"],
              count: formatNumber(counts[filter ?? "all"], locale),
              href: storesHref(locale, { status: filter, q, sort }, scenario),
              current: filter === status,
            }))}
          />
          <p aria-live="polite" className="tnum ms-auto text-sm text-dusk-ink max-md:w-full max-md:text-end">
            {formatPlural(t.count, meta.total, locale)}
          </p>
        </>
      }
      pagination={
        stores.length > 0 ? (
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) => storesHref(locale, { status, q, sort, page }, scenario)}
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
            className="mt-0"
          />
        ) : undefined
      }
    >
      {stores.length === 0 ? (
        <AdminStoresNoMatch locale={locale} status={status} q={q} sort={sort} scenario={scenario} />
      ) : (
        <>
          <AdminStoresTable
            locale={locale}
            stores={stores}
            status={status}
            q={q}
            sort={sort}
            scenario={scenario}
          />
          <AdminStoresList locale={locale} stores={stores} scenario={scenario} />
        </>
      )}
    </DashboardListFrame>
  );
}
