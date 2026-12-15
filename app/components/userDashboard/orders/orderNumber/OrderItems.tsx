import Image from "next/image";
import Money from "@/app/components/global/Money";
import ProductIcon from "@/app/components/global/ProductIcon";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

export default function OrderItems({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");
  const common = useTranslation("common.cart.items");
  const itemCount = order.items.reduce((count, orderItem) => count + orderItem.qty, 0);

  return (
    <section
      aria-labelledby="items-heading"
      className="flex flex-col rounded-2xl bg-canvas-white p-6 sm:p-8"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3 id="items-heading" className="font-heading text-[1.5rem] leading-none font-extrabold text-night-ink">
          {t.items}
        </h3>
        <span className="tnum shrink-0 font-semibold text-dusk-ink">
          {formatPlural(common, itemCount, locale)}
        </span>
      </div>

      <ul className="mt-4 flex flex-col divide-y divide-kerb-line">
        {order.items.map((orderItem) => (
          <li key={orderItem.id} className="flex min-w-0 items-center gap-4 py-4">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-store-tint sm:size-28">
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
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-night-ink">
                <bdi>{orderItem.product_name}</bdi>
              </p>
              {orderItem.variant_title && (
                <p className="mt-1 text-sm text-dusk-ink">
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
            <Money cents={orderItem.line_total_cents} locale={locale} className="tnum shrink-0 text-lg font-bold text-night-ink" />
          </li>
        ))}
      </ul>
    </section>
  );
}
