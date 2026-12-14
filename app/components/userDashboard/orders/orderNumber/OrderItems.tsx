import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import Money from "@/app/components/global/Money";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

export default function OrderItems({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");
  return (
    <section
      aria-labelledby="items-heading"
      className="rounded-xl border border-kerb-line bg-canvas-white p-5 sm:p-6"
      style={storeThemeStyle(order.store.theme)}
    >
      <h2 id="items-heading" className="text-xl font-bold text-night-ink">{t.items}</h2>
      <ul className="mt-4 divide-y divide-kerb-line">
        {order.items.map((orderItem) => (
          <li key={orderItem.id} className="flex min-w-0 items-center gap-4 py-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-store-tint">
              {orderItem.image ? (
                <Image
                  src={orderItem.image.url}
                  alt={orderItem.image.alt_text || orderItem.product_name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              ) : (
                <span className="grid size-full place-items-center">
                  <ProductIcon name={orderItem.icon} className="size-12 text-store-tx" />
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold"><bdi>{orderItem.product_name}</bdi></p>
              {orderItem.variant_title && (
                <p className="mt-1 text-sm text-dusk-ink">
                  {richMessage(t.variant, { name: <bdi dir="auto">{orderItem.variant_title}</bdi> })}
                </p>
              )}
              <p className="mt-1 text-sm text-dusk-ink">
                {formatMessage(t.quantity, { count: formatNumber(orderItem.qty, locale) })}
              </p>
            </div>
            <Money cents={orderItem.line_total_cents} locale={locale} className="shrink-0 font-semibold" />
          </li>
        ))}
      </ul>
    </section>
  );
}
