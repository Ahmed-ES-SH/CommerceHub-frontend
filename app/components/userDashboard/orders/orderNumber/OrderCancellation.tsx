import OrderCancelDialog from "@/app/components/userDashboard/orders/orderNumber/OrderCancelDialog";
import OrderCancelPanel from "@/app/components/userDashboard/orders/orderNumber/OrderCancelPanel";
import { getMyOrderView } from "@/app/helpers/dashboard/myOrderView";
import useCancelMyOrder from "@/app/hooks/dashboard/useCancelMyOrder";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = {
  order: ShopperOrder;
  locale: Locale;
  cancelState: ReturnType<typeof useCancelMyOrder>;
};

export default function OrderCancellation({ order, locale, cancelState }: Props) {
  const view = getMyOrderView(order);
  return (
    <>
      <OrderCancelPanel order={order} view={view} cancelState={cancelState} locale={locale} />
      <OrderCancelDialog order={order} locale={locale} cancelState={cancelState} />
    </>
  );
}
