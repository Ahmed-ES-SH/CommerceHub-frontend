"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import ListFilterPills from "@/app/components/global/ListFilterPills";
import ListFilterSelect from "@/app/components/global/ListFilterSelect";
import { alertsHref } from "@/app/helpers/dashboard/adminAlertHref";
import type { AdminAlertsAddress } from "@/app/helpers/dashboard/adminAlertsAddress";
import { adminAlertTypes } from "@/app/helpers/dashboard/adminAlertTypes";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { isolate } from "@/app/helpers/global/isolate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlertsList } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  locale: Locale;
  address: AdminAlertsAddress;
  counts: AdminAlertsList["counts"];
  typeCounts: AdminAlertsList["type_counts"];
  stores: AdminAlertsList["filter_stores"];
};

type Filters = Partial<Pick<AdminAlertsAddress, "state" | "type" | "store">>;

/* The state pills, type and store filters, and the order caption of the alerts list. */
export default function AlertsToolbar({ locale, address, counts, typeCounts, stores }: Props) {
  const t = useTranslation("adminFrame.alertsPage");
  const router = useRouter();
  const { state, type, store } = address;

  // The address of another filter names no page, so it opens the first one.
  function hrefFor(next: Filters): string {
    return alertsHref(locale, { state, type, store, ...next });
  }

  function push(next: Filters) {
    router.push(hrefFor(next), { scroll: false });
  }

  const storeOptions = stores.map(({ slug, name }) => ({ value: slug, label: isolate(name) }));
  // An address can name a store that has no name here; the select still has to show what is filtered.
  if (store && !stores.some(({ slug }) => slug === store)) {
    storeOptions.push({ value: store, label: isolate(store) });
  }

  const choices = [
    { id: "open", label: t.open, count: counts.open },
    { id: "resolved", label: t.resolved, count: counts.resolved },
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
        options={[{ value: "", label: t.all }, ...storeOptions]}
      />
      {(type || store) && (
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
