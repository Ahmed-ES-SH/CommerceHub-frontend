import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import VendorOrderSteps from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderSteps";
import type { DeliveryStep, VendorOrderView } from "@/app/helpers/dashboard/vendorOrderView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  The delivery panel (build notes 7): the four steps when the order is a
  confirmed, paid one, the one button that moves delivery forward, and the
  sentence that says what to do (or not to do) with this order. On a phone
  the button stays at the bottom of the screen. A suspended store may still
  move delivery, so the button does not depend on it.
*/
export default function VendorOrderDelivery({
  locale,
  order,
  view,
  onAsk,
}: {
  locale: Locale;
  order: VendorOrder;
  view: VendorOrderView;
  onAsk: (step: DeliveryStep) => void;
}) {
  const t = useTranslation("vendorOrders.details.delivery");
  const next = view.next;
  const date = order.delivered_at ? (
    <LocalTime iso={order.delivered_at} locale={locale} kind="date" />
  ) : null;

  return (
    <section
      aria-labelledby="order-delivery-heading"
      className="flex flex-col gap-5 rounded-2xl bg-awning-mist p-6"
    >
      <h2 id="order-delivery-heading" className="font-heading text-[1.25rem] font-extrabold text-night-ink">
        {t.title}
      </h2>
      <div className="flex flex-wrap items-center justify-between gap-6">
        {view.steps && (
          <div className="min-w-0 flex-1 md:max-w-3xl">
            <VendorOrderSteps current={order.fulfillment_status} />
          </div>
        )}
        {next && (
          <div className="max-md:fixed max-md:inset-x-4 max-md:bottom-4 max-md:z-20 md:shrink-0">
            <PillButton
              variant="accent"
              className="min-h-12 w-full max-md:shadow-lg md:w-auto"
              onClick={() => onAsk(next)}
            >
              {t.buttons[next]}
            </PillButton>
          </div>
        )}
      </div>
      <p className="text-[0.95rem] text-night-ink">
        {richMessage(t.notes[view.note], { date })}
      </p>
    </section>
  );
}
