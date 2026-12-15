import { Fragment } from "react";
import Money from "@/app/components/global/Money";
import MyOrderAction from "@/app/components/userDashboard/orders/MyOrderAction";
import MyOrderStatusRows from "@/app/components/userDashboard/orders/MyOrderStatusRows";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";

type MyOrderCardProps = { order: MyOrder; locale: Locale };

/*
  The white card in an order window: the number, date, saved product names,
  total, the three statuses and the action (build notes 18).
*/
export default function MyOrderCard({ order, locale }: MyOrderCardProps) {
  const t = getTranslations(locale, "myOrders");
  const { listJoiner } = getTranslations(locale, "common");

  const products = order.items.filter(
    (orderItem, index, all) =>
      all.findIndex((candidate) => candidate.product_id === orderItem.product_id) === index,
  );
  const shownProducts = products.slice(0, 2);
  const moreProducts = products.length - shownProducts.length;

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl bg-canvas-white p-5 max-sm:p-3.5">
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
          <span className="tnum font-heading text-[1.5rem] font-extrabold leading-none max-sm:text-[1.15rem]">
            <bdi>{order.number}</bdi>
          </span>
          <time dateTime={order.placed_at} className="text-[0.88rem] text-dusk-ink">
            {formatDate(order.placed_at, locale)}
          </time>
        </div>
        <p className="break-words text-[0.95rem] font-semibold">
          {shownProducts.map((product, index) => (
            <Fragment key={product.product_id}>
              {index > 0 && listJoiner}
              <bdi>{product.product_name}</bdi>
            </Fragment>
          ))}
          {moreProducts > 0 && <> {formatPlural(t.andMore, moreProducts, locale)}</>}
        </p>
        <p className="tnum pt-1 text-[1.65rem] font-bold max-sm:text-[1.3rem]">
          <Money cents={order.totals.grand_total_cents} locale={locale} />
        </p>
      </div>

      <MyOrderStatusRows order={order} locale={locale} />
      <MyOrderAction order={order} locale={locale} />
    </div>
  );
}

function formatDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "short",
    year: "numeric",
    numberingSystem: "latn",
    timeZone: "UTC",
  }).format(new Date(iso));
}
