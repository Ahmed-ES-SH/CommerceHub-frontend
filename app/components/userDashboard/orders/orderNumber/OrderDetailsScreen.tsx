import { notFound } from "next/navigation";
import SessionWatch from "@/app/components/global/SessionWatch";
import OrderDetails from "@/app/components/userDashboard/orders/orderNumber/OrderDetails";
import { getMyOrder } from "@/app/helpers/dashboard/getMyOrder";
import { requireSignedIn } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type OrderDetailsSearchParams = Promise<Record<string, string | string[] | undefined>>;

/* One order of the signed-in shopper. A wrong number and someone else's order look the same. */
export default async function OrderDetailsScreen({
  locale,
  orderNumber,
  searchParams,
}: {
  locale: Locale;
  orderNumber: string;
  searchParams: OrderDetailsSearchParams;
}) {
  const me = await requireSignedIn(locale);
  const order = await getMyOrder(orderNumber, getMockScenario(await searchParams));
  if (!order) notFound();

  return (
    <>
      <SessionWatch userId={me.id} />
      <OrderDetails locale={locale} order={order} />
    </>
  );
}
