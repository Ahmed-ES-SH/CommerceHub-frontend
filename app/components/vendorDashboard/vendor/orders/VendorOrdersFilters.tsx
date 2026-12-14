"use client";

import { ListFilter } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import SelectField from "@/app/components/global/form/SelectField";
import PillButton from "@/app/components/global/PillButton";
import {
  activeFilterCount,
  filterOptions,
  ordersHref,
  type FilterName,
  type OrderFilters,
} from "@/app/helpers/dashboard/vendorOrdersView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const FILTER_NAMES: readonly FilterName[] = ["status", "payment", "delivery"];

/*
  The three filters of the list (build notes 7). They work together and live
  in the address, so a filtered list can be shared or reloaded; a new filter
  goes back to page 1. On a phone they hide behind one "Filters" button.
*/
export default function VendorOrdersFilters({
  locale,
  filters,
  scenario,
}: {
  locale: Locale;
  filters: OrderFilters;
  scenario: string;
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
    router.push(ordersHref(locale, { ...filters, [name]: value || null }, 1, scenario));
  }

  return (
    <div className="flex flex-col gap-4">
      <PillButton
        variant="line"
        className="min-h-11 w-full gap-2 md:hidden"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        <ListFilter aria-hidden="true" className="me-2 inline size-4" />
        {t.button}
        {active > 0 && <span className="tnum ms-2">({formatNumber(active, locale)})</span>}
      </PillButton>
      <div
        id={panelId}
        role="group"
        aria-label={t.label}
        className={cn("grid-cols-1 gap-4 sm:grid-cols-2 md:grid md:grid-cols-3", open ? "grid" : "hidden")}
      >
        {FILTER_NAMES.map((name) => (
          <SelectField
            key={name}
            id={`orders-filter-${name}`}
            label={t[name]}
            value={filters[name] ?? ""}
            onChange={(event) => change(name, event.target.value)}
          >
            <option value="">{t.all}</option>
            {filterOptions[name].map((option) => (
              <option key={option} value={option}>
                {names[name][option]}
              </option>
            ))}
          </SelectField>
        ))}
      </div>
    </div>
  );
}
