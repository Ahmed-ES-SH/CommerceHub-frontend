import Image from "next/image";
import ProductIcon from "@/app/components/global/ProductIcon";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { MyOrder } from "@/app/lib/dashboard/orderListTypes";
import type { Locale } from "@/app/lib/global/locales";

type MyOrderPhotosProps = { items: MyOrder["items"]; locale: Locale };

/* One or two 64px product tiles (build notes 18), with the quantity on any that carry more than one. */
export default function MyOrderPhotos({ items, locale }: MyOrderPhotosProps) {
  const t = getTranslations(locale, "myOrders");
  const photos = items.slice(0, 2);

  return (
    <div className="flex shrink-0 items-start gap-2">
      {photos.map((orderItem) => (
        <div
          key={orderItem.id}
          className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-store-tint ring-2 ring-canvas-white"
        >
          {orderItem.image ? (
            <Image
              src={orderItem.image.url}
              alt={orderItem.image.alt_text || orderItem.product_name}
              fill
              sizes="64px"
              className="object-cover"
            />
          ) : (
            <span className="grid size-full place-items-center">
              <ProductIcon name={orderItem.icon} className="size-8 text-store-tx" />
            </span>
          )}
          {orderItem.qty > 1 && (
            <span className="tnum absolute end-1 bottom-1 rounded-full bg-night-ink px-1.5 py-0.5 text-[0.7rem] leading-none font-bold text-canvas-white">
              {formatMessage(t.qtyBadge, { count: formatNumber(orderItem.qty, locale) })}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
