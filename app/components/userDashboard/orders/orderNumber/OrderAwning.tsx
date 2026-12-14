import Link from "next/link";
import BagShape from "@/app/components/global/BagShape";
import LocalTime from "@/app/components/global/LocalTime";
import PillLink from "@/app/components/global/PillLink";
import StatusBadge from "@/app/components/global/StatusBadge";
import StoreName from "@/app/components/global/StoreName";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

export default function OrderAwning({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");
  const statusText = useTranslation("status");
  const unavailable = order.store.status !== "active";

  return (
    <header className="awning focus-on-dark">
      <div className="site-wrap grid gap-6 py-8 md:grid-cols-[1fr_auto] md:items-center md:py-10">
        <div>
          <Link href={routes.myOrders(locale)} className="inline-flex min-h-11 items-center text-awning-mist underline underline-offset-4">
            {t.back}
          </Link>
          <h1 className="mt-4 text-headline text-canvas-white">
            {t.order} <bdi dir="ltr" className="tnum">{order.number}</bdi>
          </h1>
          <p className="mt-3 text-awning-mist">
            {richMessage(t.placedOn, {
              store: unavailable ? (
                <bdi>{order.store.name}</bdi>
              ) : (
                <StoreName
                  store={order.store}
                  role="directoryCompact"
                  className="text-canvas-white"
                />
              ),
              date: <LocalTime iso={order.placed_at} locale={locale} kind="dateTime" />,
            })}
          </p>
          {!unavailable && (
            <PillLink
              href={routes.store(locale, order.store.slug)}
              variant="line"
              className="mt-3 min-h-11 border-canvas-white text-canvas-white"
            >
              {t.visitStore}
            </PillLink>
          )}
          {unavailable && (
            <p className="mt-3 max-w-2xl rounded-xl border border-white/40 p-3 text-canvas-white">
              {richMessage(t.storeUnavailable, { store: <bdi>{order.store.name}</bdi> })}
            </p>
          )}
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-canvas-white">{statusText.orderLabel}:</span>
              <StatusBadge kind="order" status={order.status} className="w-fit" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-canvas-white">{statusText.paymentLabel}:</span>
              <StatusBadge kind="payment" status={order.payment_status} className="w-fit" />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-canvas-white">{statusText.deliveryLabel}:</span>
              <StatusBadge kind="delivery" status={order.fulfillment_status} className="w-fit" />
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="relative hidden h-36 w-36 place-self-center rounded-xl bg-store-tint md:block"
          style={storeThemeStyle(order.store.theme)}
        >
          <BagShape handle={order.store.theme.bag.handle} width={110} height={128} />
          <span className="absolute start-2 end-2 top-[56%] text-center text-store-on">
            <StoreName store={order.store} role="productTag" className="block" />
          </span>
        </div>
      </div>
    </header>
  );
}
