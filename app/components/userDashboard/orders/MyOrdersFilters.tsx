import Link from "next/link";
import ListSearchField from "@/app/components/global/ListSearchField";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import {
  myOrdersHref,
  myOrdersStatusFilters,
  type MyOrdersAddress,
  type MyOrdersFilter,
  type MyOrdersFilterCounts,
} from "@/app/helpers/dashboard/myOrdersView";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

type MyOrdersFiltersProps = {
  locale: Locale;
  address: MyOrdersAddress;
  counts: MyOrdersFilterCounts;
};

const pill =
  "inline-flex h-11 items-center gap-2 rounded-full border-2 px-4 text-[0.9rem] font-bold transition-colors duration-150 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-awning-cobalt";

/*
  The filter row under the awning: status pills with their counts and a
  search field. Both live in the address; a new filter goes back to page 1.
  The search field sits outside any keyed block so typing keeps its focus.
*/
export default function MyOrdersFilters({ locale, address, counts }: MyOrdersFiltersProps) {
  const t = getTranslations(locale, "myOrders");
  const labels: Record<MyOrdersFilter, string> = {
    all: t.filters.all,
    "on-the-way": t.filters.onTheWay,
    delivered: t.filters.delivered,
    closed: t.filters.closed,
    waiting: t.filters.waiting,
  };
  const allFilters: readonly MyOrdersFilter[] = ["all", ...myOrdersStatusFilters];
  const filters = allFilters.filter(
    (filter) => filter !== "waiting" || counts.waiting > 0 || address.status === "waiting",
  );

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <nav aria-label={t.filters.label} className="flex flex-wrap items-center gap-2">
        {filters.map((filter) => {
          const active = filter === address.status;
          return (
            <Link
              key={filter}
              href={myOrdersHref(locale, {
                status: filter,
                q: address.q,
                scenario: address.scenario,
              })}
              scroll={false}
              aria-current={active ? "page" : undefined}
              className={cn(
                pill,
                active
                  ? "border-night-ink bg-night-ink text-canvas-white"
                  : "border-night-ink bg-transparent text-night-ink hover:bg-night-ink hover:text-canvas-white",
              )}
            >
              {labels[filter]}
              <span className="tnum opacity-80">{formatNumber(counts[filter], locale)}</span>
            </Link>
          );
        })}
      </nav>
      <ListSearchField
        action={routes.myOrders(locale)}
        label={t.filters.searchLabel}
        placeholder={t.filters.searchPlaceholder}
        className="lg:max-w-80"
      />
    </div>
  );
}
