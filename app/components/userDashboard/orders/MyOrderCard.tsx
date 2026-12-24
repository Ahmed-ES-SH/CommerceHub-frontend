import { Fragment } from "react";
import { ArrowRight } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import OrderNumber from "@/app/components/global/OrderNumber";
import MyOrderAction from "@/app/components/userDashboard/orders/MyOrderAction";
import MyOrderPhotos from "@/app/components/userDashboard/orders/MyOrderPhotos";
import MyOrderStatusRows from "@/app/components/userDashboard/orders/MyOrderStatusRows";
import BuyAgainButton from "@/app/components/userDashboard/shared/BuyAgainButton";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { MyOrder } from "@/app/lib/dashboard/orderListTypes";
import type { Locale } from "@/app/lib/global/locales";

type MyOrderCardProps = { order: MyOrder; locale: Locale };

/*
  The white body of an order window: the photo strip with number, date,
  product names and total, with "Buy again" and "See order" in the end
  group, then the status badges and the pending-payment row.
*/
export default function MyOrderCard({ order, locale }: MyOrderCardProps) {
  const t = getTranslations(locale, "myOrders");
  const { listJoiner } = getTranslations(locale, "common");
  const canBuyAgain =
    order.status === "expired" ||
    order.status === "cancelled" ||
    order.fulfillment_status === "delivered";

  const products = order.items.filter(
    (orderItem, index, all) =>
      all.findIndex((candidate) => candidate.product_id === orderItem.product_id) === index,
  );
  const shownProducts = products.slice(0, 2);
  const moreProducts = products.length - shownProducts.length;

  return (
    <div className="flex flex-1 flex-col gap-3 border-x-[12px] border-store bg-canvas-white px-4 py-3 max-sm:px-3">
      <div className="grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] max-sm:grid-cols-[auto_minmax(0,1fr)]">
        <MyOrderPhotos items={order.items} locale={locale} />
        <div className="flex min-w-0 flex-col gap-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="tnum font-heading text-[1.15rem] leading-none font-extrabold">
              <OrderNumber number={order.number} />
            </span>
            <LocalTime
              iso={order.placed_at}
              locale={locale}
              kind="date"
              className="text-[0.8rem] text-dusk-ink"
            />
          </div>
          <p className="break-words text-[0.9rem] font-semibold">
            {shownProducts.map((product, index) => (
              <Fragment key={product.product_id}>
                {index > 0 && listJoiner}
                <bdi>{product.product_name}</bdi>
              </Fragment>
            ))}
            {moreProducts > 0 && <> {formatPlural(t.andMore, moreProducts, locale)}</>}
          </p>
        </div>
        <div className="flex flex-col items-end justify-between gap-2 self-stretch text-end max-sm:col-span-2 max-sm:flex-row max-sm:items-center">
          <p className="tnum text-[1.25rem] leading-none font-bold">
            <Money cents={order.totals.grand_total_cents} locale={locale} />
          </p>
          <div className="flex flex-wrap items-center justify-end gap-3">
            {canBuyAgain && (
              <BuyAgainButton
                order={order}
                variant="lineSmall"
                className="pointer-events-auto relative z-10"
              />
            )}
            <span className="inline-flex items-center gap-1.5 text-[0.88rem] font-bold text-night-ink">
              {t.seeOrder}
              <ArrowRight
                aria-hidden="true"
                focusable="false"
                className="size-4 rtl:-scale-x-100"
              />
            </span>
          </div>
        </div>
      </div>

      <MyOrderStatusRows order={order} locale={locale} />
      <MyOrderAction order={order} locale={locale} />
    </div>
  );
}
