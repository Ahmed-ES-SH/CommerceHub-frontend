import Link from "next/link";
import LocalTime from "@/app/components/global/LocalTime";
import StatusBadge from "@/app/components/global/StatusBadge";
import StoreName from "@/app/components/global/StoreName";
import StorePhoto from "@/app/components/global/StorePhoto";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = {
  order: ShopperOrder;
  locale: Locale;
  /** Delivery has its own place in the tracker, so its badge only shows when there is no track. */
  showDelivery: boolean;
};

export default function OrderAwning({ order, locale, showDelivery }: Props) {
  const t = useTranslation("myOrders.details");
  const statusText = useTranslation("status");
  const unavailable = order.store.status !== "active";

  return (
    <header className="awning-compact focus-on-dark print:hidden">
      <div className="site-wrap flex items-center justify-between gap-6">
        <div className="min-w-0 flex-1">
          <Link
            href={routes.myOrders(locale)}
            className="inline-flex min-h-11 items-center text-awning-mist underline underline-offset-4"
          >
            {t.back}
          </Link>

          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <h1 className="text-tool-title text-canvas-white">
              {t.order} <bdi dir="ltr" className="tnum">{order.number}</bdi>
            </h1>
            <div className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5">
                <span className="text-[0.85rem] text-awning-mist">{statusText.orderLabel}</span>
                <StatusBadge kind="order" status={order.status} className="w-fit" />
              </span>
              <span className="flex items-center gap-1.5">
                <span className="text-[0.85rem] text-awning-mist">{statusText.paymentLabel}</span>
                <StatusBadge kind="payment" status={order.payment_status} className="w-fit" />
              </span>
              {showDelivery && (
                <span className="flex items-center gap-1.5">
                  <span className="text-[0.85rem] text-awning-mist">{statusText.deliveryLabel}</span>
                  <StatusBadge kind="delivery" status={order.fulfillment_status} className="w-fit" />
                </span>
              )}
            </div>
          </div>

          <p className="mt-2 text-[0.95rem] text-awning-mist">
            {richMessage(t.placedOn, {
              store: unavailable ? (
                <bdi>{order.store.name}</bdi>
              ) : (
                <StoreName store={order.store} role="phoneStrip" className="text-canvas-white" />
              ),
              date: <LocalTime iso={order.placed_at} locale={locale} kind="date" />,
            })}
          </p>
        </div>

        <div className="hidden shrink-0 sm:block">
          <StorePhoto store={order.store} size={96} className="size-24 rounded-2xl ring-4 ring-canvas-white" />
        </div>
      </div>
    </header>
  );
}
