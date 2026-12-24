import { notFound } from "next/navigation";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import VendorOrderDetails from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderDetails";
import VendorOrderFailure from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderFailure";
import { loadVendorOrder } from "@/app/helpers/dashboard/loadVendorOrders";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  One order of the seller (build notes 7). A wrong number and another
  store's order look the same: "Page not found", never a sign that the order
  exists. The money comes ready from the order; the page adds nothing up.
*/
export default async function VendorOrderScreen({
  locale,
  orderNumber,
}: {
  locale: Locale;
  orderNumber: string;
}) {
  const { store } = await requireStoreOwner(locale);
  const answer = await loadVendorOrder(orderNumber);

  if (!answer.ok) {
    const t = getTranslations(locale, "vendorOrders").details;
    return (
      <>
        <DashboardPageHeading
          title={richMessage(t.title, { number: <bdi dir="ltr" className="tnum">{orderNumber}</bdi> })}
          back={{ href: routes.vendor.orders(locale), label: t.back }}
        />
        <VendorOrderFailure />
      </>
    );
  }
  if (!answer.order) notFound();

  return (
    <VendorOrderDetails
      // Another order starts without the last one's question and message.
      key={answer.order.number}
      locale={locale}
      order={answer.order}
      storeStatus={store.status}
      storeName={store.name}
      // The time of this request, to say whether the share is still on hold.
      now={new Date().toISOString()}
    />
  );
}
