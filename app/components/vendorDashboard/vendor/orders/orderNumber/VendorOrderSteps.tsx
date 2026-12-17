"use client";

import { Check } from "lucide-react";
import LocalTime from "@/app/components/global/LocalTime";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { deliveryStepIcons } from "@/app/lib/dashboard/deliveryStepIcons";
import type { Locale } from "@/app/lib/global/locales";
import {
  fulfillmentStatuses,
  type FulfillmentStatus,
  type VendorOrder,
} from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

function stepDays(order: VendorOrder): Partial<Record<FulfillmentStatus, string>> {
  const days: Partial<Record<FulfillmentStatus, string>> = {};
  for (const entry of order.history) {
    if (entry.axis !== "delivery") continue;
    const previous = days[entry.to];
    if (!previous || entry.at > previous) days[entry.to] = entry.at;
  }
  return days;
}

/*
  The four delivery steps (build notes 7). A column on a phone and a row on a
  wide screen; the row mirrors in Arabic by itself. The step the order is at
  is filled, the ones behind it carry a tick, the ones ahead are outlined, so
  position never rests on colour alone.
*/
export default function VendorOrderSteps({ locale, order }: { locale: Locale; order: VendorOrder }) {
  const t = useTranslation("vendorOrders.details.delivery");
  const status = useTranslation("status");
  const currentIndex = fulfillmentStatuses.indexOf(order.fulfillment_status);
  const days = stepDays(order);

  return (
    <ol aria-label={t.steps} className="m-0 flex list-none flex-col gap-3 p-0 md:flex-row md:items-start">
      {fulfillmentStatuses.map((step, index) => {
        const here = index === currentIndex;
        const done = index < currentIndex;
        const Icon = done ? Check : deliveryStepIcons[step];
        const day = days[step];
        return (
          <li
            key={step}
            aria-current={here ? "step" : undefined}
            className="flex min-w-0 items-center gap-3 md:flex-1 md:flex-col md:items-stretch md:gap-2"
          >
            <div className="flex shrink-0 items-center gap-2 md:w-full">
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full border-2 border-night-ink",
                  here ? "bg-night-ink text-canvas-white" : "bg-canvas-white text-night-ink",
                  !here && !done && "border-dusk-ink text-dusk-ink",
                )}
              >
                <Icon className="size-4" />
              </span>
              {index < fulfillmentStatuses.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "hidden h-0.5 flex-1 md:block",
                    index < currentIndex ? "bg-night-ink" : "bg-kerb-line",
                  )}
                />
              )}
            </div>
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 md:flex-col md:items-start md:gap-1">
              <span className={cn("text-[0.9rem] text-night-ink", here ? "font-bold" : "font-semibold")}>
                {status.delivery[step]}
                {here && <span className="sr-only"> ({t.current})</span>}
              </span>
              {day && (
                <LocalTime iso={day} locale={locale} kind="day" className="text-[0.8rem] text-dusk-ink" />
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
