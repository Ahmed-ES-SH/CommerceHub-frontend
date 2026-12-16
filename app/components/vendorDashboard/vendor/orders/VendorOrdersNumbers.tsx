import Link from "next/link";
import type { VendorOrderList } from "@/app/helpers/dashboard/getVendorOrders";
import { ordersHref, type OrderFilters, type OrderSort } from "@/app/helpers/dashboard/vendorOrdersView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { deliveryStepIcons } from "@/app/lib/dashboard/deliveryStepIcons";
import type { Locale } from "@/app/lib/global/locales";
import { fulfillmentStatuses } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

/*
  "Confirmed orders" (build notes 7): one pill per delivery step with how
  many confirmed orders sit at each. Each pill opens the list filtered to
  that step, keeping the search word and the sort. On phones the pills scroll
  sideways inside their own row.
*/
export default function VendorOrdersNumbers({
  locale,
  numbers,
  filters,
  q,
  sort,
  scenario,
}: {
  locale: Locale;
  numbers: VendorOrderList["confirmed_by_delivery"];
  filters: OrderFilters;
  q: string;
  sort: OrderSort | null;
  scenario: string;
}) {
  const t = getTranslations(locale, "vendorOrders").numbers;
  const status = getTranslations(locale, "status").delivery;
  const pill =
    "inline-flex h-9 items-center gap-1.5 rounded-full border-[1.5px] px-3 text-[0.88rem] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt pointer-coarse:h-11";

  return (
    <nav aria-labelledby="confirmed-orders-heading" className="flex flex-col gap-2 md:flex-row md:items-center md:gap-4">
      <h2 id="confirmed-orders-heading" className="text-[1rem] font-bold text-night-ink">
        {t.title}
      </h2>
      <ul className="-mx-1.5 flex list-none items-center gap-2 overflow-x-auto px-1.5 py-1.5">
        {fulfillmentStatuses.map((step) => {
          const Icon = deliveryStepIcons[step];
          const current = filters.status === "confirmed" && filters.delivery === step;
          return (
            <li key={step} className="flex-none">
              <Link
                href={ordersHref(locale, {
                  filters: { status: "confirmed", payment: null, delivery: step },
                  q,
                  sort,
                  scenario,
                })}
                scroll={false}
                aria-current={current ? "true" : undefined}
                className={cn(
                  pill,
                  current
                    ? "border-night-ink bg-night-ink text-canvas-white"
                    : "border-night-ink bg-canvas-white text-night-ink hover:bg-pavement-deep",
                )}
              >
                <Icon
                  className={cn("size-4 shrink-0", step === "shipped" && "rtl:-scale-x-100")}
                  aria-hidden="true"
                  focusable="false"
                />
                <span>{status[step]}</span>
                <span className="tnum">{formatNumber(numbers[step], locale)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
