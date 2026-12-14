"use client";

import { ListFilter } from "lucide-react";
import { useRouter } from "next/navigation";
import { useId, useOptimistic, useState, useTransition } from "react";
import AdminOrdersStoreFilter from "@/app/components/adminDashboard/admin/orders/AdminOrdersStoreFilter";
import SelectField from "@/app/components/global/form/SelectField";
import PillButton from "@/app/components/global/PillButton";
import { adminOrdersHref, ORDERS_COUNT_ID, type AdminOrdersFilters } from "@/app/helpers/dashboard/adminOrdersView";
import { activeFilterCount, filterOptions, type FilterName } from "@/app/helpers/dashboard/vendorOrdersView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderStoreTile } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const STATUS_FILTERS: readonly FilterName[] = ["status", "payment", "delivery"];

/*
  The four filters and how many orders they leave (build notes 12). They
  work together and live in the address. The new choice shows at once, while
  the old list stays until the server has answered. On a phone they hide
  behind one "Filters" button.
*/
export default function AdminOrdersFilterRow({
  locale,
  filters,
  stores,
  scenario,
  count,
}: {
  locale: Locale;
  filters: AdminOrdersFilters;
  stores: Pick<AdminOrderStoreTile, "slug" | "name">[];
  scenario: string;
  /** "123 orders", or "34 of 123 orders" with a filter. */
  count: string;
}) {
  const t = useTranslation("adminOrders.filters");
  const statusNames = useTranslation("status");
  const router = useRouter();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const [loading, startTransition] = useTransition();
  const [chosen, showChosen] = useOptimistic(filters);
  const active = activeFilterCount(chosen);
  const names: Record<FilterName, Record<string, string>> = {
    status: statusNames.order,
    payment: statusNames.payment,
    delivery: statusNames.delivery,
  };

  function choose(next: AdminOrdersFilters) {
    startTransition(() => {
      showChosen(next);
      router.push(adminOrdersHref(locale, next, scenario), { scroll: false });
    });
  }

  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:items-end">
      <PillButton
        variant="line"
        className="min-h-11 w-full md:hidden"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((wasOpen) => !wasOpen)}
      >
        <ListFilter aria-hidden="true" focusable="false" className="me-2 inline size-4" />
        {t.button}
        {active > 0 && <span className="tnum ms-2">({formatNumber(active, locale)})</span>}
      </PillButton>
      <div
        id={panelId}
        role="group"
        aria-label={t.label}
        className={cn(
          "min-w-0 flex-1 grid-cols-1 gap-4 sm:grid-cols-2 md:grid xl:grid-cols-4",
          open ? "grid" : "hidden",
        )}
      >
        <AdminOrdersStoreFilter
          stores={stores}
          chosenSlug={chosen.store}
          onChoose={(store) => choose({ ...chosen, store })}
        />
        {STATUS_FILTERS.map((name) => (
          <SelectField
            key={name}
            id={`admin-orders-${name}`}
            label={t[name]}
            value={chosen[name] ?? ""}
            onChange={(event) => choose({ ...chosen, [name]: event.target.value || null })}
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
      <p
        id={ORDERS_COUNT_ID}
        role="status"
        tabIndex={-1}
        aria-busy={loading}
        className={cn(
          "tnum flex min-h-12 items-center font-heading text-[1.4rem] leading-none font-extrabold text-night-ink transition-opacity duration-150 xl:whitespace-nowrap",
          loading && "opacity-50",
        )}
      >
        {count}
      </p>
    </div>
  );
}
