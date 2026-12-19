import AdminStoreIdentity from "@/app/components/adminDashboard/admin/stores/AdminStoreIdentity";
import AdminStoreLastChange from "@/app/components/adminDashboard/admin/stores/AdminStoreLastChange";
import SortableColumnHeader from "@/app/components/global/SortableColumnHeader";
import StatusBadge from "@/app/components/global/StatusBadge";
import { nextStoreSort, storeSortDirection, storesHref, type StoreSort } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

export type AdminStoreRowsProps = {
  locale: Locale;
  stores: AdminStoreRow[];
  status: StoreStatus | null;
  q: string;
  sort: StoreSort | null;
  scenario: string;
};

const head = "px-3 text-start text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";

/* The stores as a table, for wide screens. Smaller ones read the same rows as blocks. */
export default function AdminStoresTable({
  locale,
  stores,
  status,
  q,
  sort,
  scenario,
}: AdminStoreRowsProps) {
  const t = getTranslations(locale, "adminStores").table;
  const sortHref = (key: "name" | "change") =>
    storesHref(locale, { status, q, sort: nextStoreSort(sort, key) }, scenario);

  return (
    <div className="hidden lg:block">
      <table className="w-full table-fixed border-collapse text-start">
        <caption className="sr-only">{t.caption}</caption>
        <colgroup>
          <col className="w-[40%]" />
          <col className="w-[22%]" />
          <col className="w-[18%]" />
          <col className="w-[20%]" />
        </colgroup>
        <thead>
          <tr className="h-11">
            <SortableColumnHeader
              label={t.store}
              href={sortHref("name")}
              direction={storeSortDirection(sort, "name")}
              className="ps-0"
            />
            <th scope="col" className={head}>
              {t.owner}
            </th>
            <th scope="col" className={head}>
              {t.status}
            </th>
            <SortableColumnHeader
              label={t.lastChange}
              href={sortHref("change")}
              direction={storeSortDirection(sort, "change")}
              align="start"
              className="pe-0"
            />
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {stores.map((store) => (
            <tr key={store.id} className="relative h-[72px] transition-colors duration-150 hover:bg-pavement/50">
              <td className="py-2 pe-3 ps-0">
                <AdminStoreIdentity locale={locale} store={store} scenario={scenario} />
              </td>
              <td className="px-3 py-2 text-[0.95rem] text-night-ink">
                <bdi>{store.owner_name}</bdi>
              </td>
              <td className="px-3 py-2">
                <StatusBadge kind="store" status={store.status} />
              </td>
              <td className="py-2 ps-3 pe-0 text-start">
                <AdminStoreLastChange locale={locale} store={store} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
