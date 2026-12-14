import type { VendorOrderList } from "@/app/helpers/dashboard/getVendorOrders";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { deliveryStepIcons } from "@/app/lib/dashboard/deliveryStepIcons";
import type { Locale } from "@/app/lib/global/locales";
import { fulfillmentStatuses } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

/*
  "Confirmed orders" (build notes 7): the four delivery steps with how many
  confirmed orders sit at each. An expired or cancelled order is not counted,
  because there is nothing to pack. Two by two on a phone.
*/
export default function VendorOrdersNumbers({
  locale,
  numbers,
}: {
  locale: Locale;
  numbers: VendorOrderList["confirmed_by_delivery"];
}) {
  const t = getTranslations(locale, "vendorOrders").numbers;
  const status = getTranslations(locale, "status").delivery;

  return (
    <section
      aria-labelledby="confirmed-orders-heading"
      className="flex flex-col justify-between gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white"
    >
      <h2 id="confirmed-orders-heading" className="font-heading text-[1.25rem] font-extrabold">
        {t.title}
      </h2>
      <dl className="m-0 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {fulfillmentStatuses.map((step) => {
          const Icon = deliveryStepIcons[step];
          return (
            <div key={step} className="flex flex-col gap-2">
              <span
                aria-hidden="true"
                className={cn(
                  "grid size-10 place-items-center rounded-full bg-ink-raised",
                  step === "unfulfilled" ? "text-marigold" : "text-canvas-white",
                )}
              >
                <Icon className="size-5" />
              </span>
              {/* The term comes first for a screen reader; the number is drawn above it. */}
              <dt className="order-3 text-[0.92rem] font-semibold text-ink-haze">{status[step]}</dt>
              <dd className="tnum order-2 m-0 font-heading text-[2.4rem] leading-none font-extrabold">
                {formatNumber(numbers[step], locale)}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
