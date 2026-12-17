import AdminStoreIdentity from "@/app/components/adminDashboard/admin/stores/AdminStoreIdentity";
import AdminStoreLastChange from "@/app/components/adminDashboard/admin/stores/AdminStoreLastChange";
import StatusBadge from "@/app/components/global/StatusBadge";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The stores as blocks, for phones and tablets: tile and name, address, owner, badge and last change. */
export default function AdminStoresList({
  locale,
  stores,
  scenario,
}: {
  locale: Locale;
  stores: AdminStoreRow[];
  scenario: string;
}) {
  const t = getTranslations(locale, "adminStores").table;

  return (
    <ul aria-label={t.caption} className="divide-y divide-kerb-line lg:hidden">
      {stores.map((store) => (
        <li key={store.id} className="relative flex flex-col gap-2 py-3.5">
          <AdminStoreIdentity locale={locale} store={store} scenario={scenario} owner={store.owner_name} />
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
