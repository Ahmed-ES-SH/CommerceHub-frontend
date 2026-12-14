import AdminStoreIdentity from "@/app/components/adminDashboard/admin/stores/AdminStoreIdentity";
import AdminStoreLastChange from "@/app/components/adminDashboard/admin/stores/AdminStoreLastChange";
import StatusBadge from "@/app/components/global/StatusBadge";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminStoreRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

export type AdminStoreRowsProps = {
  locale: Locale;
  stores: AdminStoreRow[];
  scenario: string;
};

const head = "px-3 py-2 text-start text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";

/* The stores as a table, for wide screens. Smaller ones read the same rows as blocks. */
export default function AdminStoresTable({ locale, stores, scenario }: AdminStoreRowsProps) {
  const t = getTranslations(locale, "adminStores").table;

  return (
    <div className="hidden lg:block">
      <table className="w-full border-collapse text-start">
        <caption className="sr-only">{t.caption}</caption>
        <thead>
          <tr className="h-11 bg-pavement">
            <th scope="col" className={cn(head, "rounded-s-lg ps-4")}>{t.store}</th>
            <th scope="col" className={head}>{t.owner}</th>
            <th scope="col" className={head}>{t.status}</th>
            <th scope="col" className={cn(head, "rounded-e-lg pe-4 text-end")}>{t.lastChange}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {stores.map((store) => (
            <tr key={store.id} className="relative h-[72px] transition-colors duration-150 hover:bg-pavement/50">
              <td className="py-2 ps-4 pe-3">
                <AdminStoreIdentity locale={locale} store={store} scenario={scenario} />
              </td>
              <td className="px-3 py-2 text-[0.95rem] text-night-ink">
                <bdi>{store.owner_name}</bdi>
              </td>
              <td className="px-3 py-2">
                <StatusBadge kind="store" status={store.status} />
              </td>
              <td className="py-2 ps-3 pe-4 text-end">
                <AdminStoreLastChange locale={locale} store={store} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
