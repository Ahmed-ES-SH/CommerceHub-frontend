import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import OrderItems from "@/app/components/userDashboard/orders/orderNumber/OrderItems";
import OrderReceipt from "@/app/components/userDashboard/orders/orderNumber/OrderReceipt";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

/*
  The order as the store's shop window (build notes 18): its fascia, its frame
  and tint, the two white panels, and the kerb under it. A store that is not
  active keeps the window but loses "Visit store", as on Store unavailable.
*/
export default function OrderShopWindow({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");
  const active = order.store.status === "active";

  return (
    <section
      aria-labelledby="store-window-heading"
      className="flex flex-col"
      style={storeThemeStyle(order.store.theme)}
    >
      <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 rounded-t-2xl bg-store px-6 py-3 text-store-on sm:px-8">
        <h2 id="store-window-heading" className="min-w-0">
          <StoreName store={order.store} role="fascia" className="block truncate" />
        </h2>
        {active && (
          <PillLink
            href={routes.store(locale, order.store.slug)}
            variant="line"
            className="min-h-11 border-store-on text-store-on hover:bg-store-on hover:text-store"
          >
            {t.visitStore}
          </PillLink>
        )}
      </div>

      <div className="border-x-[12px] border-store bg-store-tint p-5 sm:p-6">
        {!active && (
          <p className="mb-5 rounded-xl border-2 border-store bg-canvas-white p-4 font-semibold text-store-tx">
            {richMessage(t.storeUnavailable, { store: <bdi>{order.store.name}</bdi> })}
          </p>
        )}
        <div className="grid items-stretch gap-5 lg:grid-cols-[2fr_1fr]">
          <OrderItems order={order} locale={locale} />
          <OrderReceipt order={order} locale={locale} />
        </div>
      </div>

      <div aria-hidden="true" className="kerb -ms-1.5 w-[calc(100%+12px)]" />
    </section>
  );
}
