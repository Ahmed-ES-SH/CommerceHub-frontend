"use client";

import { ListFilter } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useId, useState } from "react";
import ListFilterSelect from "@/app/components/global/ListFilterSelect";
import PillButton from "@/app/components/global/PillButton";
import {
  activeAdminFilterCount,
  adminOrdersHref,
  NO_ORDER_FILTERS,
  type AdminOrdersFilters,
} from "@/app/helpers/dashboard/adminOrdersView";
import { focusOrdersCount } from "@/app/helpers/dashboard/ordersCount";
import {
  filterOptions,
  type FilterName,
  type OrderSort,
} from "@/app/helpers/dashboard/vendorOrdersView";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderStoreTile } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

const FILTER_NAMES: readonly FilterName[] = ["status", "payment", "delivery"];

/* The store and three order filters of the admin list, kept in the address and reset to page 1. */
export default function AdminOrdersFilterRow({
  locale,
  filters,
  stores,
  q,
  sort,
}: {
  locale: Locale;
  filters: AdminOrdersFilters;
  stores: Pick<AdminOrderStoreTile, "slug" | "name">[];
  q: string;
  sort: OrderSort | null;
}) {
  const t = useTranslation("adminOrders.filters");
  const status = useTranslation("status");
  const router = useRouter();
  const panelId = useId();
  const [open, setOpen] = useState(false);
  const active = activeAdminFilterCount(filters);

  const storeOptions = stores.map((store) => ({ value: store.slug, label: store.name }));
  // An address can name a store that has no name here; the select still has to show what is filtered.
  if (filters.store && !stores.some((store) => store.slug === filters.store)) {
    storeOptions.push({ value: filters.store, label: filters.store });
  }

  const names: Record<FilterName, Record<string, string>> = {
    status: status.order,
    payment: status.payment,
    delivery: status.delivery,
  };

  function push(next: AdminOrdersFilters) {
    router.push(adminOrdersHref(locale, { filters: next, q, sort }), { scroll: false });
  }

  function change(name: FilterName, value: string) {
    push({ ...filters, [name]: value || null });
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
          "w-full grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 xl:flex xl:w-auto xl:items-center xl:gap-2.5",
          open ? "grid md:grid" : "hidden md:grid xl:flex",
        )}
      >
        <ListFilterSelect
          label={t.store}
          value={filters.store ?? ""}
          onChange={(value) => push({ ...filters, store: value || null })}
          options={[{ value: "", label: t.all }, ...storeOptions]}
        />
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
          href={adminOrdersHref(locale, { filters: NO_ORDER_FILTERS, q, sort })}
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
