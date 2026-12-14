import OrderTimeline from "@/app/components/global/OrderTimeline";
import { getVendorOrderTimeline } from "@/app/helpers/dashboard/vendorOrderTimeline";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/* "What happened" (build notes 7): the shared timeline, with the seller's words. */
export default function VendorOrderTimeline({ locale, order }: { locale: Locale; order: VendorOrder }) {
  const t = useTranslation("vendorOrders.details.timeline");

  return (
    <section
      aria-labelledby="order-timeline-heading"
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6"
    >
      <h2 id="order-timeline-heading" className="font-heading text-[1.35rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      <OrderTimeline label={t.label} locale={locale} entries={getVendorOrderTimeline(order, t)} />
    </section>
  );
}
