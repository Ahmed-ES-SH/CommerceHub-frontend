"use client";

import { ListFilter } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import ListFilterSelect from "@/app/components/global/ListFilterSelect";
import PillButton from "@/app/components/global/PillButton";
import {
  activeFilterCount,
  filterOptions,
  NO_FILTERS,
  ordersHref,
  type FilterName,
  type OrderFilters,
  type OrderSort,
} from "@/app/helpers/dashboard/vendorOrdersView";
import { focusOrdersCount } from "@/app/helpers/dashboard/ordersCount";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const FILTER_NAMES: readonly FilterName[] = ["status", "payment", "delivery"];

/*
  The three filters of the list (build notes 7). They work together and live
  in the address, so a filtered list can be shared or reloaded; a new filter
  goes back to page 1 and keeps the search word and the sort. On a phone they
  hide behind one "Filters" button.
*/
export default function VendorOrdersFilters({
  locale,
  filters,
  q,
  sort,
}: {
  locale: Locale;
  filters: OrderFilters;
  q: string;
  sort: OrderSort | null;
}) {
  const t = useTranslation("vendorOrders.filters");
  const status = useTranslation("status");
  const router = useRouter();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const active = activeFilterCount(filters);

  const names: Record<FilterName, Record<string, string>> = {
    status: status.order,
    payment: status.payment,
    delivery: status.delivery,
  };

  function change(name: FilterName, value: string) {
    // "All" is an empty value: the address then names no filter of that kind.
    router.push(
      ordersHref(locale, { filters: { ...filters, [name]: value || null }, q, sort }),
      { scroll: false },
    );
  }

  return (
    <>
      <PillButton
        variant="line"
        className="min-h-11 shrink-0 gap-2 md:hidden"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        <ListFilter aria-hidden="true" className="size-4" />
        {t.button}
        {active > 0 && <span className="tnum">({formatNumber(active, locale)})</span>}
      </PillButton>
      <div
        id={panelId}
        role="group"
        aria-label={t.label}
        className={cn(
          "w-full grid-cols-1 gap-2 sm:grid-cols-3 md:flex md:w-auto md:items-center md:gap-2.5",
          open ? "grid" : "hidden",
        )}
      >
        {FILTER_NAMES.map((name) => (
          <ListFilterSelect
            key={name}
            label={t[name]}
            value={filters[name] ?? ""}
            onChange={(value) => change(name, value)}
            options={[
              { value: "", label: t.all },
              ...filterOptions[name].map((option) => ({
                value: option,
                label: names[name][option],
              })),
            ]}
          />
        ))}
      </div>
      {active > 0 && (
        <Link
          href={ordersHref(locale, { filters: NO_FILTERS, q, sort })}
          scroll={false}
          onClick={focusOrdersCount}
          className="inline-flex min-h-11 items-center px-1 text-[0.9rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.clear}
        </Link>
      )}
    </>
  );
}
