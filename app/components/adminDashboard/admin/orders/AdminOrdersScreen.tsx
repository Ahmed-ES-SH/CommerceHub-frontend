import EmptyPanel from "@/app/components/global/EmptyPanel";
import AdminOrdersFailure from "@/app/components/adminDashboard/admin/orders/AdminOrdersFailure";
import AdminOrdersHeading from "@/app/components/adminDashboard/admin/orders/AdminOrdersHeading";
import AdminOrdersPanel from "@/app/components/adminDashboard/admin/orders/AdminOrdersPanel";
import AdminOrdersRefundFailed from "@/app/components/adminDashboard/admin/orders/AdminOrdersRefundFailed";
import { adminOrdersAddress } from "@/app/helpers/dashboard/adminOrdersView";
import { getAdminOrders, type AdminOrdersAnswer } from "@/app/helpers/dashboard/getAdminOrders";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

export type AdminOrdersSearchParams = Promise<AdminAddress>;

/* The admin orders list reads its search, filters, sort and page from the address. */
export default async function AdminOrdersScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: AdminOrdersSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = await searchParams;
  const scenario = getMockScenario(address);
  const requested = adminOrdersAddress(address);
  let orders: AdminOrdersAnswer;
  try {
    orders = await getAdminOrders({
      ...address,
      q: requested.q || undefined,
      sort: requested.sort ?? undefined,
      page: String(requested.page),
    });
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

  const knownStore = orders.filter_stores.some((store) => store.slug === requested.filters.store);
  const filters = knownStore ? requested.filters : { ...requested.filters, store: null };
  const refund = orders.oldest_failed_refund;

  return (
    <>
      <AdminOrdersHeading locale={locale} />
      {refund && (
        <AdminOrdersRefundFailed
          locale={locale}
          refund={refund}
          openCount={orders.open_refund_failed_count}
          scenario={scenario}
        />
      )}
      <AdminOrdersPanel
        locale={locale}
        orders={orders}
        filters={filters}
        q={requested.q}
        sort={requested.sort}
        scenario={scenario}
      />
    </>
  );
}
