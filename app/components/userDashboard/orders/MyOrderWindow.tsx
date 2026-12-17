import Link from "next/link";
import StoreName from "@/app/components/global/StoreName";
import MyOrderCard from "@/app/components/userDashboard/orders/MyOrderCard";
import OrderCount from "@/app/components/userDashboard/shared/OrderCount";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { isolate } from "@/app/helpers/global/isolate";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type MyOrderWindowProps = { order: MyOrder; locale: Locale };

/*
  One order as a shop window: a 44px fascia with the store's name and count,
  the white card body, and a kerb. The invisible link over the whole window
  opens the order and rings the window when focused by keyboard.
*/
export default function MyOrderWindow({ order, locale }: MyOrderWindowProps) {
  const t = getTranslations(locale, "myOrders");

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

      <div className="pointer-events-none flex h-11 shrink-0 items-center justify-between gap-4 rounded-t-2xl bg-store px-5 text-store-on">
        <h2 className="min-w-0 truncate">
          <StoreName store={order.store} role="fascia" className="block" />
        </h2>
        <OrderCount items={order.items} className="shrink-0 text-[0.85rem] font-semibold" />
      </div>

      <div className="pointer-events-none flex flex-1">
        <MyOrderCard order={order} locale={locale} />
      </div>

      <div className="kerb -ms-1.5 w-[calc(100%+12px)]" aria-hidden="true" />
    </article>
  );
}
