"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import ListFilterPills from "@/app/components/global/ListFilterPills";
import ListFilterSelect from "@/app/components/global/ListFilterSelect";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import { adminAlertTypes } from "@/app/helpers/dashboard/adminAlertTypes";
import type { AdminAlertChosenFilters, AdminAlertStoreOption } from "@/app/helpers/dashboard/adminAlertsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  scenario: string;
  openCount: number;
  resolvedCount: number;
  filters: AdminAlertChosenFilters;
  typeCounts: Record<AdminAlert["type"], number>;
  storeOptions: AdminAlertStoreOption[];
};

/* The state pills, type and store filters, and the order caption of the alerts list. */
export default function AlertsToolbar({
  locale,
  scenario,
  openCount,
  resolvedCount,
  filters,
  typeCounts,
  storeOptions,
}: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const router = useRouter();
  const { state, type, store } = filters;
  const activeFilters = Boolean(type || store);

  function hrefFor(next: Partial<Pick<AdminAlertChosenFilters, "state" | "type" | "store">>): string {
    return alertsHref(locale, { state, type, store, ...next }, scenario);
  }

  function push(next: Partial<Pick<AdminAlertChosenFilters, "state" | "type" | "store">>) {
    router.push(hrefFor(next), { scroll: false });
  }

  const choices = [
    { id: "open", label: t.open, count: openCount },
    { id: "resolved", label: t.resolved, count: resolvedCount },
  ] as const;

  return (
    <>
      <ListFilterPills
        label={t.statusFilter}
        items={choices.map((choice) => ({
          key: choice.id,
          label: choice.label,
          count: formatNumber(choice.count, locale),
          href: hrefFor({ state: choice.id }),
          current: choice.id === state,
        }))}
      />
      <ListFilterSelect
        label={t.filterType}
        value={type ?? ""}
        onChange={(value) =>
          push({ type: adminAlertTypes.find((kind) => kind === value) ?? null })
        }
        options={[
          { value: "", label: t.all },
          ...adminAlertTypes.map((kind) => ({
            value: kind,
            label: formatMessage(t.typeOption, {
              type: t.titles[kind],
              count: formatNumber(typeCounts[kind], locale),
            }),
          })),
        ]}
      />
      <ListFilterSelect
        label={t.filterStore}
        value={store ?? ""}
        onChange={(value) => push({ store: value || null })}
        options={[
          { value: "", label: t.all },
          ...storeOptions.map((option) => ({ value: option.id, label: isolate(option.name) })),
        ]}
      />
      {activeFilters && (
        <Link
          href={hrefFor({ type: null, store: null })}
          scroll={false}
          className="inline-flex min-h-11 items-center px-1 text-[0.9rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.clearFilters}
        </Link>
      )}
      <p className="ms-auto text-[0.9rem] font-semibold text-dusk-ink max-md:w-full max-md:text-end">
        {state === "open" ? t.orderOpen : t.orderResolved}
      </p>
    </>
  );
}
