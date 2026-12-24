import Image from "next/image";
import Money from "@/app/components/global/Money";
import ProductIcon from "@/app/components/global/ProductIcon";
import OrderCount from "@/app/components/userDashboard/shared/OrderCount";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

export default function OrderItems({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");

  return (
    <section
      aria-labelledby="items-heading"
      className="flex flex-col rounded-2xl bg-canvas-white p-6 sm:p-8 print:rounded-none print:p-0"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3 id="items-heading" className="font-heading text-[1.5rem] leading-none font-extrabold text-night-ink">
          {t.items}
        </h3>
        <OrderCount items={order.items} className="shrink-0 font-semibold text-dusk-ink" />
      </div>

      <ul className="mt-4 flex flex-col divide-y divide-kerb-line">
        {order.items.map((orderItem) => (
          // On a narrow screen the line total, then the text, drop to a line of their own.
          <li key={orderItem.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 py-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-store-tint sm:size-28">
              {orderItem.image ? (
                <Image
                  src={orderItem.image.url}
                  alt={orderItem.image.alt_text || orderItem.product_name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              ) : (
                <span className="grid size-full place-items-center">
                  <ProductIcon name={orderItem.icon} className="size-12 text-store-tx" />
                </span>
              )}
            </div>
            <div className="flex-1 basis-24">
              <p className="font-semibold wrap-anywhere text-night-ink">
                <bdi>{orderItem.product_name}</bdi>
              </p>
              {orderItem.variant_title && (
                <p className="mt-1 text-sm wrap-anywhere text-dusk-ink">
                  <bdi dir="auto">{orderItem.variant_title}</bdi>
                </p>
              )}
              <p className="tnum mt-1 text-night-ink">
                {richMessage(t.qtyPrice, {
                  count: formatNumber(orderItem.qty, locale),
                  price: <Money cents={orderItem.unit_price_cents} locale={locale} />,
                })}
              </p>
            </div>
            {/* The wrapper pushes to the page's end side; <Money> is always left to right. */}
            <span className="ms-auto">
              <Money cents={orderItem.line_total_cents} locale={locale} className="tnum text-lg font-bold wrap-anywhere text-night-ink" />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
