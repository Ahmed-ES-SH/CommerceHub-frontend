import EmptyPanel from "@/app/components/global/EmptyPanel";
import AdminOrdersFailure from "@/app/components/adminDashboard/admin/orders/AdminOrdersFailure";
import AdminOrdersHeading from "@/app/components/adminDashboard/admin/orders/AdminOrdersHeading";
import AdminOrdersPanel from "@/app/components/adminDashboard/admin/orders/AdminOrdersPanel";
import AdminOrdersRefundFailed from "@/app/components/adminDashboard/admin/orders/AdminOrdersRefundFailed";
import AdminOrdersStores from "@/app/components/adminDashboard/admin/orders/AdminOrdersStores";
import { adminOrdersFilters, type AdminOrdersFilters } from "@/app/helpers/dashboard/adminOrdersView";
import { getAdminOrders, type AdminOrdersAnswer } from "@/app/helpers/dashboard/getAdminOrders";
import { firstValue } from "@/app/helpers/global/firstValue";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

export type AdminOrdersSearchParams = Promise<AdminAddress>;

/*
  The filters and the page come from the address (build notes 12). The two
  panels at the top never follow them. With no orders at all, only the title
  and the message are left.
*/
export default async function AdminOrdersScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminOrdersSearchParams;
}) {
  const address = await searchParams;
  const scenario = getMockScenario(address);
  const requested = adminOrdersFilters(address);
  let orders: AdminOrdersAnswer;
  try {
    orders = await getAdminOrders({ ...address, ...setFilters(requested), page: firstValue(address.page) });
  } catch (error) {
    console.error(error);
    return (
      <>
        <AdminOrdersHeading locale={locale} />
        <AdminOrdersFailure />
      </>
    );
  }

  if (orders.all_count === 0) {
    const t = getTranslations(locale, "adminOrders").none;
    return (
      <>
        <AdminOrdersHeading locale={locale} />
        <EmptyPanel title={t.title} body={t.text} />
      </>
    );
  }

  // The server skips a store it does not know, so the filter must not look set either.
  const knownStore = orders.filter_stores.some((store) => store.slug === requested.store);
  const filters = knownStore ? requested : { ...requested, store: null };
  const refund = orders.oldest_failed_refund;

  return (
    <>
      <AdminOrdersHeading locale={locale} />
      <div className={cn("grid grid-cols-1 items-stretch gap-6", refund && "xl:grid-cols-2")}>
        {refund && (
          <AdminOrdersRefundFailed
            locale={locale}
            refund={refund}
            openCount={orders.open_refund_failed_count}
            scenario={scenario}
          />
        )}
        <AdminOrdersStores locale={locale} orders={orders} filters={filters} scenario={scenario} />
      </div>
      <AdminOrdersPanel locale={locale} orders={orders} filters={filters} scenario={scenario} />
    </>
  );
}

function setFilters({ store, status, payment, delivery }: AdminOrdersFilters) {
  return {
    store: store ?? undefined,
    status: status ?? undefined,
    payment: payment ?? undefined,
    delivery: delivery ?? undefined,
  };
}
