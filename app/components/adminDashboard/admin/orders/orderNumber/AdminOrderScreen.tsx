import { notFound } from "next/navigation";
import AdminOrderCustomerPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCustomerPanel";
import AdminOrderDetails from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderDetails";
import AdminOrderFailure from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderFailure";
import AdminOrderReceipt from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderReceipt";
import AdminOrderStorePanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderStorePanel";
import AdminOrderTitle from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderTitle";
import { adminStorePictureBySlug } from "@/app/helpers/dashboard/adminStorePictureBySlug";
import { getAdminOrder, type AdminOrderAnswer } from "@/app/helpers/dashboard/getAdminOrder";
import { requirePlatformAdmin } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import { SAMPLE_NOW } from "@/app/lib/dashboard/vendorConstants";
import type { Locale } from "@/app/lib/global/locales";

export type AdminOrderSearchParams = Promise<AdminAddress>;

/*
  One order (build notes 12). The customer, the store and the receipt never
  change on this page, so they are drawn here: the email and the address
  reach no client component.
*/
export default async function AdminOrderScreen({
  locale,
  orderNumber,
  searchParams,
}: {
  locale: Locale;
  orderNumber: string;
  searchParams: AdminOrderSearchParams;
}) {
  await requirePlatformAdmin(locale);
  const address = await searchParams;
  let answer: AdminOrderAnswer | null;
  try {
    answer = await getAdminOrder(orderNumber, address);
  } catch (error) {
    console.error(error);
    return (
      <>
        <AdminOrderTitle locale={locale} orderNumber={orderNumber} />
        <AdminOrderFailure />
      </>
    );
  }
  if (!answer) notFound();

  const { order, progress, alerts } = answer;
  const scenario = getMockScenario(address);
  return (
    <AdminOrderDetails
      // Another order starts from the server's answer, not from what was done to the last one.
      key={order.id}
      locale={locale}
      order={progress}
      alerts={alerts}
      now={SAMPLE_NOW}
      customer={<AdminOrderCustomerPanel locale={locale} order={order} scenario={scenario} />}
      store={
        <AdminOrderStorePanel
          locale={locale}
          store={{ ...order.store, ...adminStorePictureBySlug(order.store.slug) }}
          scenario={scenario}
        />
      }
      receipt={<AdminOrderReceipt locale={locale} order={order} />}
    />
  );
}
