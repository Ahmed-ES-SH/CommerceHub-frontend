import Link from "next/link";
import AdminOrderPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderPanel";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import StatusBadge from "@/app/components/global/StatusBadge";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { AdminStorePicture } from "@/app/lib/dashboard/adminTypes";
import type { AdminOrderStore } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/* The store that sold the order, as it stands today: its status is not the order's. */
export default function AdminOrderStorePanel({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminOrderStore & AdminStorePicture;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOrderDetails").store;

  return (
    <AdminOrderPanel id="order-store-title" title={t.title}>
      <div className="flex items-start gap-3">
        <AdminStoreTile store={store} size={48} className="size-12" />
        <div className="flex min-w-0 flex-col items-start gap-1">
          <Link
            href={withScenario(routes.admin.store(locale, store.id), scenario)}
            className="relative inline-block text-[1.05rem] font-bold text-awning-cobalt hover:underline after:absolute after:inset-x-0 after:top-1/2 after:h-11 after:-translate-y-1/2 after:content-['']"
          >
            <bdi>{store.name}</bdi>
          </Link>
          <p className="text-[0.92rem] text-dusk-ink">
            <bdi>{store.owner_name}</bdi>
          </p>
          <StatusBadge kind="store" status={store.status} />
        </div>
      </div>
    </AdminOrderPanel>
  );
}
