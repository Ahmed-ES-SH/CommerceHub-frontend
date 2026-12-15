"use client";

import ListPagination from "@/app/components/global/ListPagination";
import VendorSubscribersTable from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersTable";
import { subscribersHref } from "@/app/helpers/dashboard/vendorSubscribersView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorSubscriberList } from "@/app/lib/dashboard/subscriberTypes";
import type { Locale } from "@/app/lib/global/locales";

/* "Your list" (build notes 21): ten people a page, and the pages once there are more. */
export default function VendorSubscribersPanel({
  locale,
  list,
  scenario,
}: {
  locale: Locale;
  list: VendorSubscriberList;
  scenario: string;
}) {
  const t = useTranslation("subscribers");
  const { data, meta } = list;
  const from = (meta.current_page - 1) * meta.per_page + 1;

  return (
    <section
      aria-labelledby="subscriber-list"
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="subscriber-list" className="font-heading text-[1.45rem] font-extrabold text-night-ink">
          {t.list.title}
        </h2>
        <p className="text-[0.92rem] text-dusk-ink">{t.list.order}</p>
      </div>
      {list.hides_people && <p className="text-[0.92rem] text-dusk-ink">{t.list.hidden}</p>}
      <VendorSubscribersTable locale={locale} items={data} />
      <div className="mt-auto">
        <ListPagination
          current={meta.current_page}
          last={meta.last_page}
          hrefFor={(page) => subscribersHref(locale, page, scenario)}
          labels={{
            variant: "compact",
            label: t.pagination.label,
            previous: t.pagination.previous,
            next: t.pagination.next,
            status: formatMessage(t.pagination.status, {
              from: formatNumber(from, locale),
              to: formatNumber(from + data.length - 1, locale),
              total: formatNumber(meta.total, locale),
            }),
          }}
        />
      </div>
    </section>
  );
}
