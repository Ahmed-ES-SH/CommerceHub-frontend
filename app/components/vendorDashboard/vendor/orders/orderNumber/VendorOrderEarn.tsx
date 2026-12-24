import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { shareAvailability, type VendorOrderView } from "@/app/helpers/dashboard/vendorOrderView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

/*
  What the seller earns (build notes 7). The fee and the share come ready
  from the order; nothing is added up here. A cancelled order shows the share
  with a line through it and says it was taken back, so the meaning never
  rests on the line alone.
*/
export default function VendorOrderEarn({
  locale,
  order,
  view,
  now,
}: {
  locale: Locale;
  order: VendorOrder;
  view: VendorOrderView;
  now: string;
}) {
  const t = useTranslation("vendorOrders.details.earn");
  // Only a share that is still the seller's has a day it becomes available.
  const availability = view.earn === "share" ? shareAvailability(order, now) : null;
  const showsShare = view.earn === "share" || view.earn === "takenBack";
  const takenBackCents = view.earn === "takenBack" ? order.reversed_share_cents : null;
  const takenBack = takenBackCents !== null;
  const date = order.available_at ? (
    <LocalTime iso={order.available_at} locale={locale} kind="date" />
  ) : null;

  return (
    <section
      aria-labelledby="order-earn-heading"
      className="flex flex-col gap-5 bg-night-ink p-6 text-canvas-white"
    >
      <h2 id="order-earn-heading" className="text-[1.25rem] font-bold">
        {t.title}
      </h2>
      {showsShare ? (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3 text-[1rem]">
            <span className="text-ink-haze">{t.orderTotal}</span>
            <Money cents={order.totals.grand_total_cents} locale={locale} className="tnum font-semibold" />
          </div>
          {!takenBack && (
            <div className="flex items-start justify-between gap-3 text-[1rem]">
              <div>
                <p className="text-ink-haze">{t.fee}</p>
                <p className="text-[0.84rem] text-ink-haze">
                  {richMessage(t.feeNote, { base: <Money cents={order.fee_base_cents} locale={locale} /> })}
                </p>
              </div>
              <span className="tnum font-semibold">
                <bdi dir="ltr">−{formatMoney(order.platform_fee_cents, locale)}</bdi>
              </span>
            </div>
          )}
          <div className="border-s-[3px] border-marigold ps-3">
            <p className="text-[0.95rem] text-ink-haze">{t.share}</p>
            <Money
              cents={takenBackCents ?? order.vendor_share_cents}
              locale={locale}
              className={cn(
                "tnum block font-heading text-[1.9rem] leading-tight font-bold whitespace-nowrap text-canvas-white",
                takenBack && "line-through",
              )}
            />
          </div>
          <p className="pt-1 text-[0.88rem] text-ink-haze">
            {takenBack && t.takenBack}
            {availability === "onHold" && richMessage(t.onHold, { date })}
            {availability === "available" && richMessage(t.availableSince, { date })}
          </p>
        </div>
      ) : (
        <p className="text-[1rem] text-ink-haze">{view.earn === "nothingYet" ? t.nothingYet : t.nothingAdded}</p>
      )}
      {view.refundFailed && <p className="text-[0.92rem] text-canvas-white">{t.refundFailed}</p>}
    </section>
  );
}
