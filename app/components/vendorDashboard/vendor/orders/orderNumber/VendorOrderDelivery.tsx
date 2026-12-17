"use client";

import { useRef } from "react";
import LocalTime from "@/app/components/global/LocalTime";
import PillButton from "@/app/components/global/PillButton";
import VendorOrderSteps from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderSteps";
import type { DeliveryStep, VendorOrderView } from "@/app/helpers/dashboard/vendorOrderView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useIsInViewport } from "@/app/hooks/global/useIsInViewport";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  The delivery panel (build notes 7): the four steps when the order is a
  confirmed, paid one, the one button that moves delivery forward, and the
  sentence that says what to do (or not to do) with this order. On a phone a
  bar holds the button at the bottom while the panel's button is out of view.
  A suspended store may still move delivery, so the button does not depend on it.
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
  const actionRef = useRef<HTMLDivElement>(null);
  const actionInView = useIsInViewport(actionRef);
  const next = view.next;
  const date = order.delivered_at ? (
    <LocalTime iso={order.delivered_at} locale={locale} kind="date" />
  ) : null;

  return (
    <section
      aria-labelledby="order-delivery-heading"
      className="flex flex-col gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-5"
    >
      <h2 id="order-delivery-heading" className="text-[1.25rem] font-bold text-night-ink">
        {t.title}
      </h2>
      {(view.steps || next) && (
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-6">
          {view.steps && (
            <div className="min-w-0 flex-1">
              <VendorOrderSteps locale={locale} order={order} />
            </div>
          )}
          {next && (
            <div ref={actionRef} className="md:shrink-0">
              <PillButton
                variant="accent"
                className="min-h-12 w-full md:w-auto"
                onClick={() => onAsk(next)}
              >
                {t.buttons[next]}
              </PillButton>
            </div>
          )}
        </div>
      )}
      <p className="text-[0.95rem] text-night-ink">
        {richMessage(t.notes[view.note], { date })}
      </p>
      {next && actionInView === false && (
        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-kerb-line bg-canvas-white px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden print:hidden">
          <PillButton variant="accent" className="min-h-12 w-full" onClick={() => onAsk(next)}>
            {t.buttons[next]}
          </PillButton>
        </div>
      )}
    </section>
  );
}
