"use client";

import DeliveryTrack from "@/app/components/userDashboard/orders/orderNumber/DeliveryTrack";
import OrderAwning from "@/app/components/userDashboard/orders/orderNumber/OrderAwning";
import OrderCancellation from "@/app/components/userDashboard/orders/orderNumber/OrderCancellation";
import OrderItems from "@/app/components/userDashboard/orders/orderNumber/OrderItems";
import OrderReceipt from "@/app/components/userDashboard/orders/orderNumber/OrderReceipt";
import OrderTimelinePanel from "@/app/components/userDashboard/orders/orderNumber/OrderTimelinePanel";
import PillLink from "@/app/components/global/PillLink";
import { getMyOrderView } from "@/app/helpers/dashboard/myOrderView";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useCancelMyOrder from "@/app/hooks/dashboard/useCancelMyOrder";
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
      <OrderAwning order={order} locale={locale} />
      <div className="site-wrap mt-6 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)]">
        <div className="flex min-w-0 flex-col gap-5">
          <DeliveryTrack order={order} view={view} locale={locale} />
          {view.buttons.includes("continuePayment") && (
            <div className="sticky bottom-2 z-10 rounded-xl border border-kerb-line bg-canvas-white p-3 sm:static sm:border-0 sm:bg-transparent sm:p-0">
              <PillLink
                href={routes.checkout(locale, order.store.slug)}
                variant="accent"
                className="min-h-11 w-full"
              >
                {t.buttons.continuePayment}
              </PillLink>
            </div>
          )}
          <OrderItems order={order} locale={locale} />
        </div>
        <div className="flex min-w-0 flex-col gap-5">
          <OrderReceipt order={order} locale={locale} />
          {view.buttons.includes("goToCart") && (
            <PillLink href={routes.cart(locale)} variant="line" className="min-h-11 w-fit">
              {t.buttons.goToCart}
            </PillLink>
          )}
          <OrderCancellation order={order} locale={locale} cancelState={cancelState} />
        </div>
      </div>
      <div className="site-wrap mt-5">
        <OrderTimelinePanel order={order} locale={locale} />
      </div>
    </main>
  );
}
