import { Check, Circle, CircleDot, Contrast, PackageCheck, PackageX, Truck } from "lucide-react";
import OrderStatusMessage from "@/app/components/userDashboard/orders/orderNumber/OrderStatusMessage";
import type { OrderView } from "@/app/helpers/dashboard/myOrderView";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; view: OrderView; locale: Locale };
const STEP_ICONS = [CircleDot, Contrast, Truck, PackageCheck];
const STEPS = ["unfulfilled", "processing", "shipped", "delivered"] as const;

export default function DeliveryTrack({ order, view, locale }: Props) {
  const t = useTranslation("myOrders.details");
  const status = useTranslation("status");
  const stateText = <OrderStatusMessage order={order} viewKey={view.text} text={t} locale={locale} />;
  const currentStep = STEPS.indexOf(order.fulfillment_status);

  return (
    <section aria-labelledby="delivery-heading" className="rounded-xl border border-kerb-line bg-canvas-white p-5 sm:p-6">
      <h2 id="delivery-heading" className="text-xl font-bold text-night-ink">{t.delivery}</h2>
      {view.track === "fourSteps" ? (
        <ol className="mt-5 grid gap-4 sm:grid-cols-4">
          {STEPS.map((step, index) => {
            const current = index === currentStep;
            const completed = index < currentStep;
            const Icon = completed ? Check : STEP_ICONS[index] ?? Circle;
            return (
              <li
                key={step}
                aria-current={current ? "step" : undefined}
                className="flex min-h-14 items-center gap-3 sm:flex-col sm:items-start"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-10 shrink-0 place-items-center rounded-full border-2",
                    current || completed
                      ? "border-awning-cobalt bg-awning-mist text-awning-cobalt"
                      : "border-kerb-line text-dusk-ink",
                  )}
                >
                  <Icon className="size-5" />
                </span>
                <span className={current || completed ? "font-semibold" : "text-dusk-ink"}>
                  {status.delivery[step]}
                </span>
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="mt-5 flex items-start gap-4 rounded-xl bg-awning-mist p-4 text-night-ink">
          <PackageX aria-hidden="true" className="mt-1 size-7 shrink-0" />
          <p>{stateText}</p>
        </div>
      )}
      {view.track === "fourSteps" && (
        <p className="mt-5 text-dusk-ink">{stateText}</p>
      )}
    </section>
  );
}
