"use client";

import PillLink from "@/app/components/global/PillLink";
import DeliveryTrack from "@/app/components/userDashboard/orders/orderNumber/DeliveryTrack";
import OrderAddressPanel from "@/app/components/userDashboard/orders/orderNumber/OrderAddressPanel";
import OrderAwning from "@/app/components/userDashboard/orders/orderNumber/OrderAwning";
import OrderCancelDialog from "@/app/components/userDashboard/orders/orderNumber/OrderCancelDialog";
import OrderCancelPanel from "@/app/components/userDashboard/orders/orderNumber/OrderCancelPanel";
import OrderShopWindow from "@/app/components/userDashboard/orders/orderNumber/OrderShopWindow";
import OrderTimelinePanel from "@/app/components/userDashboard/orders/orderNumber/OrderTimelinePanel";
import { getMyOrderView } from "@/app/helpers/dashboard/myOrderView";
import useCancelMyOrder from "@/app/hooks/dashboard/useCancelMyOrder";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { locale: Locale; order: ShopperOrder };

export default function OrderDetails({ locale, order: initialOrder }: Props) {
  const t = useTranslation("myOrders.details");
  const cancelState = useCancelMyOrder({ initialOrder });
  const order = cancelState.order;
  const view = getMyOrderView(order);

  return (
    <main id="main" className="flex-1 pb-12">
      {/* Before DeliveryTrack: effects run in this order, and the notice there can
          only take the focus once the modal dialog has closed. */}
      <OrderCancelDialog order={order} locale={locale} cancelState={cancelState} />
      <OrderAwning order={order} locale={locale} showDelivery={view.track === "none"} />

      <div className="site-wrap flex flex-col gap-6 pt-12">
        <DeliveryTrack order={order} view={view} locale={locale} cancelState={cancelState} />
        <OrderShopWindow order={order} locale={locale} />
        <div className="grid items-start gap-5 lg:grid-cols-2 lg:grid-rows-[auto_1fr] print:grid-cols-1">
          <OrderAddressPanel order={order} locale={locale} />
          <OrderTimelinePanel order={order} locale={locale} />
          <OrderCancelPanel order={order} view={view} locale={locale} cancelState={cancelState} />
        </div>
      </div>

      {view.buttons.includes("continuePayment") && (
        /* The one bar that stays at the bottom of a phone screen. */
        <div className="sticky bottom-0 z-10 mt-8 border-t border-kerb-line bg-canvas-white px-3 py-3 sm:hidden print:hidden">
          <PillLink href={routes.checkout(locale, order.store.slug)} variant="accent" className="min-h-11 w-full">
            {t.buttons.continuePayment}
          </PillLink>
        </div>
      )}
    </main>
  );
}
