import { useEffect, useRef } from "react";
import {
  Check,
  CircleAlert,
  CircleCheck,
  CircleDot,
  CircleHelp,
  Clock,
  Contrast,
  Hourglass,
  PackageCheck,
  RotateCcw,
  Truck,
  type LucideIcon,
} from "lucide-react";
import OrderActionButtons from "@/app/components/userDashboard/orders/orderNumber/OrderActionButtons";
import OrderNotice from "@/app/components/userDashboard/orders/orderNumber/OrderNotice";
import OrderStatusMessage from "@/app/components/userDashboard/orders/orderNumber/OrderStatusMessage";
import type { MyOrderViewText, OrderView } from "@/app/helpers/dashboard/myOrderView";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useCancelMyOrder from "@/app/hooks/dashboard/useCancelMyOrder";
import { cn } from "@/app/lib/global/utils";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = {
  order: ShopperOrder;
  view: OrderView;
  locale: Locale;
  cancelState: ReturnType<typeof useCancelMyOrder>;
};

const STEP_ICONS = [CircleDot, Contrast, Truck, PackageCheck];
const STEPS = ["unfulfilled", "processing", "shipped", "delivered"] as const;

/* An order with no track shows one icon; the four-step states never read this. */
const NO_TRACK_ICONS: Record<MyOrderViewText, LucideIcon> = {
  waitingPayment: Clock,
  endedUnpaid: Hourglass,
  lateRefunding: RotateCcw,
  lateRefunded: CircleCheck,
  cancelledRefunding: RotateCcw,
  cancelledRefunded: CircleCheck,
  refundFailed: CircleAlert,
  statusUnavailable: CircleHelp,
  notStarted: CircleDot,
  processing: Contrast,
  shipped: Truck,
  delivered: PackageCheck,
};

export default function DeliveryTrack({ order, view, locale, cancelState }: Props) {
  const t = useTranslation("myOrders.details");
  const status = useTranslation("status");
  const noticeRef = useRef<HTMLDivElement>(null);
  const currentStep = STEPS.indexOf(order.fulfillment_status);
  const NoTrackIcon = NO_TRACK_ICONS[view.text];
  const stateText = <OrderStatusMessage order={order} viewKey={view.text} text={t} locale={locale} />;

  // The dialog's opener can disappear with the refreshed order, so focus lands here.
  useEffect(() => {
    if (cancelState.notice) noticeRef.current?.focus();
  }, [cancelState.notice]);

  return (
    <section aria-labelledby="delivery-heading" className="flex flex-col print:hidden">
      <div className="rounded-t-2xl bg-awning-mist p-4 sm:p-5">
        {cancelState.notice && (
          <OrderNotice notice={cancelState.notice} storeName={order.store.name} noticeRef={noticeRef} />
        )}

        <h2 id="delivery-heading" className="sr-only">
          {t.delivery}
        </h2>

        {view.track === "fourSteps" ? (
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute top-4 start-[12.5%] end-[12.5%] h-0.5 bg-night-ink"
            />
            <ol className="relative grid grid-cols-4 gap-2">
              {STEPS.map((step, index) => {
                const current = index === currentStep;
                const Icon = index < currentStep ? Check : STEP_ICONS[index];
                const label = index === 0 ? t.steps.received : status.delivery[step];
                return (
                  <li
                    key={step}
                    aria-current={current ? "step" : undefined}
                    className="flex flex-col items-center gap-1.5 text-center"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full border-2 border-night-ink",
                        current ? "bg-night-ink text-canvas-white" : "bg-canvas-white text-night-ink",
                      )}
                    >
                      <Icon className="size-4" />
                    </span>
                    <span
                      className={cn(
                        "text-[0.78rem] leading-tight sm:text-[0.9rem]",
                        current ? "font-bold" : "font-semibold",
                      )}
                    >
                      {label}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : (
          <div className="flex items-start gap-3">
            <NoTrackIcon aria-hidden="true" focusable="false" className="size-8 shrink-0 text-night-ink" />
            <p className="text-[0.95rem] text-night-ink">{stateText}</p>
          </div>
        )}

        {view.track === "fourSteps" && (
          <p className="mt-2 text-[0.95rem] font-semibold text-night-ink">{stateText}</p>
        )}

        <OrderActionButtons order={order} view={view} locale={locale} cancelState={cancelState} />
      </div>
      <div aria-hidden="true" className="kerb -ms-1.5 -me-1.5" />
    </section>
  );
}
