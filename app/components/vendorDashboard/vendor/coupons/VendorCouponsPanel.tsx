"use client";

import ListFilterPills from "@/app/components/global/ListFilterPills";
import ListPagination from "@/app/components/global/ListPagination";
import ListSearchField from "@/app/components/global/ListSearchField";
import DashboardListFrame from "@/app/components/global/DashboardListFrame";
import VendorCouponsList from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsList";
import VendorCouponsNoResults from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsNoResults";
import VendorCouponsTable, {
  type VendorCouponRowsProps,
} from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsTable";
import {
  couponFilters,
  couponsHref,
  nextCouponSort,
  type CouponSort,
} from "@/app/helpers/dashboard/vendorCouponsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponStatus, VendorCouponList } from "@/app/lib/dashboard/couponTypes";
import { routes } from "@/app/lib/global/routes";

/* "All coupons" (build notes 20): filters, search and the table or list straight on the pavement. */
export default function VendorCouponsPanel({
  meta,
  counts,
  totalAll,
  status,
  q,
  sort,
  scenario,
  ...rows
}: VendorCouponRowsProps & {
  meta: VendorCouponList["meta"];
  counts: Record<CouponStatus, number>;
  /** Every coupon of the store, whatever the filter. */
  totalAll: number;
  status: CouponStatus | null;
  q: string;
  sort: CouponSort | null;
  scenario: string;
}) {
  const t = useTranslation("coupons");
  const filterTexts = useTranslation("coupons.filters");
  const searchTexts = useTranslation("coupons.search");
  const paginationTexts = useTranslation("coupons.pagination");
  const { clock, items } = rows;
  const { locale } = clock;
  const sortHref = (key: "used" | "ends") =>
    couponsHref(locale, { status, q, sort: nextCouponSort(sort, key) }, scenario);
  const base = { status, q, sort };

  return (
    <section aria-labelledby="all-coupons" className="flex min-w-0 flex-col gap-4">
      <h2 id="all-coupons" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
        {t.all}
      </h2>
      <DashboardListFrame
        toolbar={
          <>
            <ListFilterPills
              label={filterTexts.label}
              items={couponFilters.map((filter) => ({
                key: filter ?? "all",
                label: filter ? t.status[filter] : filterTexts.all,
                count: formatNumber(filter ? counts[filter] : totalAll, locale),
                href: couponsHref(locale, { ...base, status: filter }, scenario),
                current: filter === status,
                alert: filter === "limit_reached" && counts.limit_reached > 0,
              }))}
            />
            <ListSearchField
              action={routes.vendor.coupons(locale)}
              label={searchTexts.label}
              placeholder={searchTexts.placeholder}
              className="min-w-0 w-full md:ms-auto md:max-w-60"
            />
          </>
        }
        pagination={
          items.length > 0 ? (
            <ListPagination
              current={meta.current_page}
              last={meta.last_page}
              hrefFor={(page) => couponsHref(locale, { ...base, page }, scenario)}
              labels={{
                variant: "numbered",
                label: paginationTexts.label,
                previous: paginationTexts.previous,
                next: paginationTexts.next,
                pageLabel: (page) => ({
                  text: formatNumber(page, locale),
                  ariaLabel: formatMessage(paginationTexts.page, {
                    page: formatNumber(page, locale),
                  }),
                }),
              }}
              className="mt-0"
            />
          ) : undefined
        }
      >
        {items.length === 0 ? (
          <VendorCouponsNoResults locale={locale} q={q} sort={sort} scenario={scenario} />
        ) : (
          <>
            <VendorCouponsTable {...rows} sort={sort} sortHref={sortHref} />
            <VendorCouponsList {...rows} />
          </>
        )}
      </DashboardListFrame>
    </section>
  );
}
