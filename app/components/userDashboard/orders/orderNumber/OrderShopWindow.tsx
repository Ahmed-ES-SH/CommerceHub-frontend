import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import LocalTime from "@/app/components/global/LocalTime";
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
  const active = order.store.is_available;

  return (
    <section
      aria-labelledby="store-window-heading"
      className="flex flex-col"
      style={storeThemeStyle(order.store.theme)}
    >
      <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 rounded-t-2xl bg-store px-6 py-3 text-store-on sm:px-8 print:min-h-0 print:rounded-none print:border-b-2 print:border-night-ink print:bg-transparent print:px-0 print:py-0 print:text-night-ink">
        <h2 id="store-window-heading" className="min-w-0">
          <StoreName store={order.store} role="fascia" oneLine className="block" />
        </h2>
        {active && (
          <PillLink
            href={routes.store(locale, order.store.slug)}
            variant="line"
            className="min-h-11 border-store-on text-store-on hover:bg-store-on hover:text-store print:hidden"
          >
            {t.visitStore}
          </PillLink>
        )}
      </div>

      <div className="border-x-[12px] border-store bg-store-tint p-5 sm:p-6 print:border-0 print:bg-transparent print:p-4">
        <div className="mb-4 hidden print:block">
          <p className="font-heading text-[1.4rem] leading-tight font-extrabold text-night-ink">
            <bdi dir="ltr" className="tnum">{order.number}</bdi>
          </p>
          <p className="text-sm text-dusk-ink">
            <LocalTime iso={order.placed_at} locale={locale} kind="date" />
          </p>
        </div>
        {!active && (
          <p className="mb-5 rounded-xl border-2 border-store bg-canvas-white p-4 font-semibold text-store-tx print:hidden">
            {richMessage(t.storeUnavailable, { store: <bdi>{order.store.name}</bdi> })}
            {/* An order that ended, or was never paid, has nothing left to be valid for. */}
            {order.status === "confirmed" && <> {t.orderStillValid}</>}
          </p>
        )}
        {/* Every column may shrink: the panels wrap their own rows rather than widen the window. */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] print:grid-cols-1">
          <OrderItems order={order} locale={locale} />
          <OrderReceipt order={order} locale={locale} />
        </div>
      </div>

      <div aria-hidden="true" className="kerb -ms-1.5 w-[calc(100%+12px)] print:hidden" />
    </section>
  );
}
