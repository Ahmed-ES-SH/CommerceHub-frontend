import EmptyPanel from "@/app/components/global/EmptyPanel";
import AdminOrdersFailure from "@/app/components/adminDashboard/admin/orders/AdminOrdersFailure";
import AdminOrdersHeading from "@/app/components/adminDashboard/admin/orders/AdminOrdersHeading";
import AdminOrdersPanel from "@/app/components/adminDashboard/admin/orders/AdminOrdersPanel";
import AdminOrdersRefundFailed from "@/app/components/adminDashboard/admin/orders/AdminOrdersRefundFailed";
import { adminOrdersAddress } from "@/app/helpers/dashboard/adminOrdersView";
import { loadAdminOrders } from "@/app/helpers/dashboard/loadAdminOrders";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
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
  const requested = adminOrdersAddress(await searchParams);
  const load = await loadAdminOrders(requested);

  if (!load.ok) {
    return (
      <>
        <AdminOrdersHeading locale={locale} />
        <AdminOrdersFailure />
      </>
    );
  }

  const { list } = load;
  if (list.all_count === 0) {
    const t = getTranslations(locale, "adminOrders").none;
    return (
      <>
        <AdminOrdersHeading locale={locale} />
        <EmptyPanel title={t.title} body={t.text} />
      </>
    );
  }

  const refund = list.oldest_failed_refund;
  // Read after the request's data, so it is the time of this visit.
  const now = new Date().getTime();

  return (
    <>
      <AdminOrdersHeading locale={locale} />
      {refund && (
        <AdminOrdersRefundFailed locale={locale} refund={refund} openCount={list.open_refund_failed_count} />
      )}
      <AdminOrdersPanel
        locale={locale}
        orders={list}
        filters={requested.filters}
        q={requested.q}
        sort={requested.sort}
        now={now}
      />
    </>
  );
}
