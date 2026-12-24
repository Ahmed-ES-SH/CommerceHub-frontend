import { notFound } from "next/navigation";
import SessionWatch from "@/app/components/global/SessionWatch";
import OrderDetails from "@/app/components/userDashboard/orders/orderNumber/OrderDetails";
import OrderDetailsFailure from "@/app/components/userDashboard/orders/orderNumber/OrderDetailsFailure";
import { loadMyOrder } from "@/app/helpers/dashboard/loadMyOrders";
import { requireSignedIn } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";

/* One order of the signed-in shopper. A wrong number and someone else's order look the same. */
export default async function OrderDetailsScreen({
  locale,
  orderNumber,
}: {
  locale: Locale;
  orderNumber: string;
}) {
  const me = await requireSignedIn(locale);
  const answer = await loadMyOrder(orderNumber);
  if (answer.ok && !answer.order) notFound();

  return (
    <>
      <SessionWatch userId={me.id} />
      {answer.ok && answer.order ? (
        <OrderDetails locale={locale} order={answer.order} />
      ) : (
        <OrderDetailsFailure />
      )}
    </>
  );
}
