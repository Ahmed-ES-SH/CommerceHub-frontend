import AdminOrderPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderPanel";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import PillLink from "@/app/components/global/PillLink";
import StatusBadge from "@/app/components/global/StatusBadge";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { AdminOrderStore } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/* The store that sold the order, as it stands today: its status is not the order's. */
export default function AdminOrderStorePanel({
  locale,
  store,
  scenario,
}: {
  locale: Locale;
  store: AdminOrderStore;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOrderDetails").store;

  return (
    <AdminOrderPanel id="order-store-title" title={t.title}>
      <AdminStoreTile store={store} className="size-16 font-heading text-[1.2rem] font-extrabold" />
      <div className="flex flex-col items-start gap-1">
        <p className="text-[1.15rem] font-bold">
          <bdi>{store.name}</bdi>
        </p>
        <p className="text-[0.92rem] text-dusk-ink">
          <bdi>{store.owner_name}</bdi>
        </p>
        <StatusBadge kind="store" status={store.status} className="mt-2" />
      </div>
      <PillLink
        href={withScenario(routes.admin.store(locale, store.id), scenario)}
        variant="line"
        className="mt-auto min-h-11 w-full"
      >
        {t.open}
      </PillLink>
    </AdminOrderPanel>
  );
}
