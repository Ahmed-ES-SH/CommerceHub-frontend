import { Check } from "lucide-react";
import { deliveryStepIcons } from "@/app/lib/dashboard/deliveryStepIcons";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { fulfillmentStatuses, type FulfillmentStatus } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

/*
  The four delivery steps (build notes 7). A column on a phone and a row on a
  wide screen; the row mirrors in Arabic by itself. The step the order is at
  is filled, the ones behind it carry a tick, the ones ahead are outlined, so
  position never rests on colour alone.
*/
export default function VendorOrderSteps({ current }: { current: FulfillmentStatus }) {
  const t = useTranslation("vendorOrders.details.delivery");
  const status = useTranslation("status");
  const currentIndex = fulfillmentStatuses.indexOf(current);

  return (
    <ol aria-label={t.steps} className="m-0 flex list-none flex-col gap-4 p-0 md:flex-row md:justify-between">
      {fulfillmentStatuses.map((step, index) => {
        const here = index === currentIndex;
        const done = index < currentIndex;
        const Icon = done ? Check : deliveryStepIcons[step];
        return (
          <li
            key={step}
            aria-current={here ? "step" : undefined}
            className="flex min-h-11 items-center gap-3 md:w-24 md:flex-col md:text-center"
          >
            <span
              aria-hidden="true"
              className={cn(
                "grid size-12 shrink-0 place-items-center rounded-full border-2 border-night-ink md:size-16",
                here ? "bg-night-ink text-canvas-white" : "bg-canvas-white text-night-ink",
                !here && !done && "border-dusk-ink text-dusk-ink",
              )}
            >
              <Icon className="size-6 md:size-7" />
            </span>
            <span className={cn("text-[0.9rem] text-night-ink", here ? "font-bold" : "font-semibold")}>
              {status.delivery[step]}
              {here && <span className="sr-only"> ({t.current})</span>}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
