import EmptyPanel from "@/app/components/global/EmptyPanel";
import ListPagination from "@/app/components/global/ListPagination";
import AdminStoresFailure from "@/app/components/adminDashboard/admin/stores/AdminStoresFailure";
import AdminStoresFilters from "@/app/components/adminDashboard/admin/stores/AdminStoresFilters";
import AdminStoresList from "@/app/components/adminDashboard/admin/stores/AdminStoresList";
import AdminStoresNoMatch from "@/app/components/adminDashboard/admin/stores/AdminStoresNoMatch";
import AdminStoresSearch from "@/app/components/adminDashboard/admin/stores/AdminStoresSearch";
import AdminStoresTable from "@/app/components/adminDashboard/admin/stores/AdminStoresTable";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getAdminStores } from "@/app/helpers/dashboard/getAdminStores";
import { filterValue } from "@/app/helpers/dashboard/vendorIndex";
import { firstValue } from "@/app/helpers/global/firstValue";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { storeStatuses } from "@/app/lib/global/orderTypes";

/*
  Every store, with the search, the status filter and the page of the
  address (build notes 11). A failed load says so and leaves the queue
  above it alone.
*/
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
  let list: Awaited<ReturnType<typeof getAdminStores>>;
  try {
    list = await getAdminStores({ ...address, status: status ?? undefined, q, page: firstValue(address.page) });
  } catch {
    return <AdminStoresFailure part="list" />;
  }

  const { data: stores, counts, meta } = list;
  // The counts follow the search, so only an unsearched zero means there are no stores at all.
  if (counts.all === 0 && !q) return <EmptyPanel title={t.none.title} body={t.none.text} />;

  const from = (meta.current_page - 1) * meta.per_page + 1;
  return (
    <section
      aria-labelledby="stores-all-title"
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <h2 id="stores-all-title" className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.all.title}
      </h2>
      <div className="flex min-w-0 flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <AdminStoresSearch locale={locale} status={status} q={q} scenario={scenario} />
        <AdminStoresFilters locale={locale} status={status} q={q} counts={counts} scenario={scenario} />
      </div>
      {stores.length === 0 ? (
        <AdminStoresNoMatch locale={locale} status={status} q={q} scenario={scenario} />
      ) : (
        <>
          <AdminStoresTable locale={locale} stores={stores} scenario={scenario} />
          <AdminStoresList locale={locale} stores={stores} scenario={scenario} />
          <ListPagination
            current={meta.current_page}
            last={meta.last_page}
            hrefFor={(page) => storesHref(locale, { status, q, page }, scenario)}
            labels={{
              variant: "compact",
              label: t.pagination.label,
              previous: t.pagination.previous,
              next: t.pagination.next,
              status: formatMessage(t.pagination.status, {
                from: formatNumber(from, locale),
                to: formatNumber(from + stores.length - 1, locale),
                total: formatNumber(meta.total, locale),
              }),
            }}
          />
        </>
      )}
    </section>
  );
}
