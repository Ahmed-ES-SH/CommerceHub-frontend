import { notFound } from "next/navigation";
import AdminOrderDetails from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderDetails";
import AdminOrderFailure from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderFailure";
import AdminOrderTitle from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderTitle";
import { loadAdminOrder } from "@/app/helpers/dashboard/loadAdminOrders";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

/* One order for the admin. A number with no order is the normal "Page not found"; a failed load is not. */
export default async function AdminOrderScreen({ locale, orderNumber }: { locale: Locale; orderNumber: string }) {
  await requirePlatformAdmin(locale);
  const load = await loadAdminOrder(orderNumber);

  if (!load.ok) {
    return (
      <>
        <AdminOrderTitle locale={locale} orderNumber={orderNumber} />
        <AdminOrderFailure />
      </>
    );
  }
  if (!load.order) notFound();

  return (
    // Another order starts with no question and no message of the last one.
    <AdminOrderDetails
      key={load.order.number}
      locale={locale}
      order={load.order}
      // Read after the request's data, so it is the time of this visit.
      now={new Date().getTime()}
    />
  );
}
