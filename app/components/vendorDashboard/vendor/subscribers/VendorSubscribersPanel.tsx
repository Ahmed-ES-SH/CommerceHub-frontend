"use client";

import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import ListPagination from "@/app/components/global/ListPagination";
import ListSearchField from "@/app/components/global/ListSearchField";
import VendorSubscribersNoResults from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersNoResults";
import VendorSubscribersTable from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscribersTable";
import { subscribersHref } from "@/app/helpers/dashboard/vendorSubscribersView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorSubscriberList } from "@/app/lib/dashboard/subscriberTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  "Your list" (build notes 21): the search, the count or "Newest first", the
  emails, and the numbered pages. The search word and the page live in the
  address; a search that matches nobody says so and offers everyone.
*/
export default function VendorSubscribersPanel({
  locale,
  list,
  q,
  scenario,
}: {
  locale: Locale;
  list: VendorSubscriberList;
  q: string;
  scenario: string;
}) {
  const t = useTranslation("subscribers");
  const { data, meta } = list;

  return (
    <div className="flex flex-col gap-4">
      <h2 id="subscriber-list" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.list.title}
      </h2>
      <DashboardListFrame
        label={t.list.title}
        toolbar={
          <>
            <ListSearchField
              action={routes.vendor.subscribers(locale)}
              label={t.search.label}
              placeholder={t.search.placeholder}
              className="min-w-0 flex-1 md:max-w-72"
            />
            <p aria-live="polite" className="tnum shrink-0 text-sm whitespace-nowrap text-dusk-ink">
              {q ? formatPlural(t.search.found, meta.total, locale) : t.list.order}
            </p>
          </>
        }
        pagination={
          data.length > 0 ? (
            <ListPagination
              current={meta.current_page}
              last={meta.last_page}
              hrefFor={(page) => subscribersHref(locale, { q, page }, scenario)}
              labels={{
                variant: "numbered",
                label: t.pagination.label,
                previous: t.pagination.previous,
                next: t.pagination.next,
                pageLabel: (page) => ({
                  text: formatNumber(page, locale),
                  ariaLabel: formatMessage(t.pagination.page, {
                    page: formatNumber(page, locale),
                  }),
                }),
              }}
              className="mt-0"
            />
          ) : undefined
        }
      >
        {data.length === 0 ? (
          <VendorSubscribersNoResults
            locale={locale}
            term={q}
            clearHref={subscribersHref(locale, { q: "" }, scenario)}
          />
        ) : (
          <>
            {list.hides_people && (
              <p className="py-3 text-sm text-dusk-ink">{t.list.hidden}</p>
            )}
            <VendorSubscribersTable locale={locale} items={data} />
          </>
        )}
      </DashboardListFrame>
    </div>
  );
}
