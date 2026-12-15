"use client";

import ListPagination from "@/app/components/global/ListPagination";
import VendorCouponsList from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsList";
import VendorCouponsTable, {
  type VendorCouponRowsProps,
} from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsTable";
import { couponsHref } from "@/app/helpers/dashboard/vendorCouponsView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorCouponList } from "@/app/lib/dashboard/couponTypes";

/* "All coupons" (build notes 20): the table or the list, and the pages once there are more than ten. */
export default function VendorCouponsPanel({
  meta,
  total,
  scenario,
  ...rows
}: VendorCouponRowsProps & {
  meta: VendorCouponList["meta"];
  /** The coupons of the store without the ones deleted here. */
  total: number;
  scenario: string;
}) {
  const t = useTranslation("coupons");
  const { clock, items } = rows;
  const { locale } = clock;
  const from = (meta.current_page - 1) * meta.per_page + 1;

  return (
    <section
      aria-labelledby="all-coupons"
      className="flex min-w-0 flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-4"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="all-coupons" className="font-heading text-[1.45rem] font-extrabold text-night-ink">
          {t.all}
        </h2>
        <p className="tnum text-[0.92rem] text-dusk-ink">{formatPlural(t.total, total, locale)}</p>
      </div>
      <VendorCouponsTable {...rows} />
      <VendorCouponsList {...rows} />
      {items.length > 0 && (
        <ListPagination
          current={meta.current_page}
          last={meta.last_page}
          hrefFor={(page) => couponsHref(locale, page, scenario)}
          labels={{
            variant: "compact",
            label: t.pagination.label,
            previous: t.pagination.previous,
            next: t.pagination.next,
            status: formatMessage(t.pagination.status, {
              from: formatNumber(from, locale),
              to: formatNumber(from + items.length - 1, locale),
              total: formatNumber(total, locale),
            }),
          }}
        />
      )}
    </section>
  );
}
