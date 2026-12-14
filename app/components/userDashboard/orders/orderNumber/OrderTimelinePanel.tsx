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
    <section aria-labelledby="timeline-heading" className="rounded-xl border border-kerb-line bg-canvas-white p-5 sm:p-6">
      <h2 id="timeline-heading" className="mb-4 text-xl font-bold text-night-ink">{t.timeline}</h2>
      <OrderTimeline
        label={t.timeline}
        locale={locale}
        entries={entries.map((entry) => ({
          ...entry,
          by: <bdi>{entry.by}</bdi>,
        }))}
      />
    </section>
  );
}
