"use client";

import PillLink from "@/app/components/global/PillLink";
import DeliveryTrack from "@/app/components/userDashboard/orders/orderNumber/DeliveryTrack";
import OrderAddressPanel from "@/app/components/userDashboard/orders/orderNumber/OrderAddressPanel";
import OrderAwning from "@/app/components/userDashboard/orders/orderNumber/OrderAwning";
import OrderCancelDialog from "@/app/components/userDashboard/orders/orderNumber/OrderCancelDialog";
import OrderCancelPanel from "@/app/components/userDashboard/orders/orderNumber/OrderCancelPanel";
import OrderShopWindow from "@/app/components/userDashboard/orders/orderNumber/OrderShopWindow";
import OrderTimelinePanel from "@/app/components/userDashboard/orders/orderNumber/OrderTimelinePanel";
import { getMyOrderView, getViewOfPaidOrder } from "@/app/helpers/dashboard/myOrderView";
import useCancelMyOrder from "@/app/hooks/dashboard/useCancelMyOrder";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { locale: Locale; order: ShopperOrder };

export default function OrderDetails({ locale, order }: Props) {
  const t = useTranslation("myOrders.details");
  const cancelState = useCancelMyOrder(order.number, locale);
  const foundPaid = cancelState.notice?.text === "alreadyPaid";
  const view = foundPaid ? getViewOfPaidOrder(order) : getMyOrderView(order);

  return (
    <main id="main" className="flex-1 pb-12">
      {/* Before DeliveryTrack: effects run in this order, and the notice there can
          only take the focus once the modal dialog has closed. */}
      <OrderCancelDialog order={order} locale={locale} cancelState={cancelState} />
      <OrderAwning order={order} locale={locale} showDelivery={view.track === "none"} />

      <div className="site-wrap flex flex-col gap-6 pt-12">
        <DeliveryTrack order={order} view={view} locale={locale} cancelState={cancelState} />
        <OrderShopWindow order={order} locale={locale} />
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2 lg:grid-rows-[auto_1fr] print:grid-cols-1">
          <OrderAddressPanel order={order} locale={locale} />
          <OrderTimelinePanel order={order} locale={locale} />
          <OrderCancelPanel order={order} view={view} locale={locale} cancelState={cancelState} />
        </div>
      </div>

      {view.buttons.includes("continuePayment") && order.checkout_url && (
        /* The one bar that stays at the bottom of a phone screen. */
        <div className="sticky bottom-0 z-10 mt-8 border-t border-kerb-line bg-canvas-white px-3 py-3 sm:hidden print:hidden">
          <PillLink href={order.checkout_url} variant="accent" className="min-h-11 w-full">
            {t.buttons.continuePayment}
          </PillLink>
        </div>
      )}
    </main>
  );
}
