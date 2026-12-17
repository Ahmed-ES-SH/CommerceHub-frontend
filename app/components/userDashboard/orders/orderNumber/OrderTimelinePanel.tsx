import OrderTimeline from "@/app/components/global/OrderTimeline";
import { getMyOrderTimeline } from "@/app/helpers/dashboard/myOrderTimeline";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

export default function OrderTimelinePanel({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");
  const entries = getMyOrderTimeline(order, t);

  return (
    <section
      aria-labelledby="timeline-heading"
      className="flex flex-col print:hidden lg:col-start-2 lg:row-span-2 lg:row-start-1"
    >
      <div className="flex flex-1 flex-col gap-6 rounded-t-2xl bg-night-ink p-6 text-canvas-white sm:p-8">
        <h2 id="timeline-heading" className="font-heading text-[1.9rem] leading-tight font-extrabold text-canvas-white max-sm:text-[1.6rem]">
          {t.timeline}
        </h2>
        <OrderTimeline
          label={t.timeline}
          locale={locale}
          tone="night"
          entries={entries.map((entry) => ({
            ...entry,
            by: <bdi>{entry.by}</bdi>,
          }))}
        />
      </div>
      <div aria-hidden="true" className="kerb -ms-1.5 -me-1.5" />
    </section>
  );
}
