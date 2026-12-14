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
    <section aria-labelledby="delivery-heading" className="flex flex-col">
      <div className="rounded-t-2xl bg-awning-mist p-6 sm:p-8">
        {cancelState.notice && (
          <OrderNotice notice={cancelState.notice} storeName={order.store.name} noticeRef={noticeRef} />
        )}

        <h2 id="delivery-heading" className="font-heading text-[1.9rem] leading-tight font-extrabold text-night-ink max-sm:text-[1.6rem]">
          {t.delivery}
        </h2>

        {view.track === "fourSteps" ? (
          <div className="relative mt-8">
            <div
              aria-hidden="true"
              className="absolute top-9 start-[12.5%] end-[12.5%] hidden h-1 bg-night-ink sm:block"
            />
            <ol className="relative grid gap-6 sm:grid-cols-4 sm:gap-4">
              {STEPS.map((step, index) => {
                const current = index === currentStep;
                const Icon = index < currentStep ? Check : STEP_ICONS[index];
                return (
                  <li
                    key={step}
                    aria-current={current ? "step" : undefined}
                    className="flex flex-col items-center gap-3 text-center"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "grid size-[72px] shrink-0 place-items-center rounded-full border-2 border-night-ink",
                        current ? "bg-night-ink text-canvas-white" : "bg-canvas-white text-night-ink",
                      )}
                    >
                      <Icon className="size-8" />
                    </span>
                    <span className={cn("text-[1.05rem]", current ? "font-bold" : "font-semibold")}>
                      {status.delivery[step]}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        ) : (
          <div className="mt-8 flex items-start gap-4">
            <NoTrackIcon aria-hidden="true" focusable="false" className="size-12 shrink-0 text-night-ink" />
            <p className="text-night-ink">{stateText}</p>
          </div>
        )}

        {view.track === "fourSteps" && <p className="mt-6 font-semibold text-night-ink">{stateText}</p>}

        <OrderActionButtons order={order} view={view} locale={locale} cancelState={cancelState} />
      </div>
      <div aria-hidden="true" className="kerb -ms-1.5 -me-1.5" />
    </section>
  );
}
