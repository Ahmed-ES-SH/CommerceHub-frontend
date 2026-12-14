import Link from "next/link";
import StoreName from "@/app/components/global/StoreName";
import MyOrderCard from "@/app/components/userDashboard/orders/MyOrderCard";
import MyOrderPhotos from "@/app/components/userDashboard/orders/MyOrderPhotos";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { isolate } from "@/app/helpers/global/isolate";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type MyOrderWindowProps = { order: MyOrder; locale: Locale };

/*
  One order as a shop window (build notes 18): the store's fascia, its photos
  and the white card. The whole window opens the order through the invisible
  link, so the visible "See order" is only its face.
*/
export default function MyOrderWindow({ order, locale }: MyOrderWindowProps) {
  const t = getTranslations(locale, "myOrders");
  const common = getTranslations(locale, "common");
  const itemCount = order.items.reduce((count, orderItem) => count + orderItem.qty, 0);

  return (
    <article className="relative flex flex-col" style={storeThemeStyle(order.store.theme)}>
      <Link
        href={routes.myOrder(locale, order.number)}
        aria-label={formatMessage(t.seeOrderLabel, {
          number: isolate(order.number),
          store: isolate(order.store.name),
        })}
        className="absolute inset-0 z-0 rounded-2xl focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-night-ink"
      />

      <div className="pointer-events-none flex h-[60px] shrink-0 items-center justify-between gap-4 rounded-t-2xl bg-store px-6 text-store-on">
        <h2 className="min-w-0 truncate">
          <StoreName store={order.store} role="fascia" className="block" />
        </h2>
        <span className="tnum shrink-0 text-[0.95rem] font-semibold">
          {formatPlural(common.cart.items, itemCount, locale)}
        </span>
      </div>

      <div className="pointer-events-none grid flex-1 grid-cols-[200px_1fr] gap-5 border-x-[12px] border-store bg-store-tint p-5 max-sm:grid-cols-[96px_1fr] max-sm:gap-3 max-sm:p-3.5">
        <MyOrderPhotos items={order.items} />
        <MyOrderCard order={order} locale={locale} />
      </div>

      <div className="kerb -ms-1.5 w-[calc(100%+12px)]" aria-hidden="true" />
    </article>
  );
}
