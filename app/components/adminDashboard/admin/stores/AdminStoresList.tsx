import AdminStoreIdentity from "@/app/components/adminDashboard/admin/stores/AdminStoreIdentity";
import AdminStoreLastChange from "@/app/components/adminDashboard/admin/stores/AdminStoreLastChange";
import type { AdminStoreRowsProps } from "@/app/components/adminDashboard/admin/stores/AdminStoresTable";
import StatusBadge from "@/app/components/global/StatusBadge";
import { getTranslations } from "@/app/helpers/global/getTranslations";

/*
  The stores as blocks, for phones and tablets (build notes 11): the tile,
  the name and the web address, then the owner, the badge and the last change.
*/
export default function AdminStoresList({ locale, stores, scenario }: AdminStoreRowsProps) {
  const t = getTranslations(locale, "adminStores").table;

  return (
    <ul aria-label={t.caption} className="divide-y divide-kerb-line border-t border-kerb-line lg:hidden">
      {stores.map((store) => (
        <li key={store.id} className="relative flex flex-col gap-3 py-4">
          <AdminStoreIdentity locale={locale} store={store} scenario={scenario} />
          <p className="text-[0.95rem] text-night-ink">
            <span className="sr-only">{t.owner} </span>
            <bdi>{store.owner_name}</bdi>
          </p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <StatusBadge kind="store" status={store.status} />
            <span>
              <span className="sr-only">{t.lastChange} </span>
              <AdminStoreLastChange locale={locale} store={store} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}
