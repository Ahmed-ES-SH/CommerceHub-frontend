"use client";

import VendorCouponCheckoutPreview from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponCheckoutPreview";
import VendorCouponDeleteDialog from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponDeleteDialog";
import VendorCouponLastUsed from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponLastUsed";
import VendorCouponRules from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponRules";
import VendorCouponShareCode from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponShareCode";
import VendorCouponsEmpty from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsEmpty";
import VendorCouponsPanel from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsPanel";
import type { CouponFilters, CouponSort } from "@/app/helpers/dashboard/vendorCouponsView";
import { useVendorCouponActions } from "@/app/hooks/dashboard/useVendorCouponActions";
import { useBrowserTimeZone } from "@/app/hooks/global/useBrowserTimeZone";
import type { CouponStatus, VendorCouponList } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

/*
  The coupons page under its title (build notes 20): the last use or code to
  share, the filtered list and the two explanations. One component, because
  turning a coupon off moves the numbers and can take the code to share away.
*/
export default function VendorCouponsBoard({
  locale,
  list,
  status,
  q,
  sort,
  storeStatus,
  scenario,
}: {
  locale: Locale;
  list: VendorCouponList;
  status: CouponStatus | null;
  q: string;
  sort: CouponSort | null;
  storeStatus: StoreStatus;
  scenario: string;
}) {
  const clock = { locale, now: list.now, timeZone: useBrowserTimeZone() };
  const filters: CouponFilters = { status, q, sort };
  const actions = useVendorCouponActions({
    list,
    clock,
    filters,
    storeWaiting: storeStatus === "pending",
    scenario,
  });
  const { items, counts, totalAll, newestActive } = actions.view;
  const readOnly = storeStatus === "suspended";
  const hasFirstPanel = list.last_use !== null || newestActive !== null;
  const preview = list.preview && !actions.isDeleted(list.preview.coupon.id) ? list.preview : null;

  return (
    <>
      {totalAll > 0 ? (
        <>
          {hasFirstPanel && (
            <div className="min-w-0">
              {list.last_use ? (
                <VendorCouponLastUsed locale={locale} use={list.last_use} />
              ) : (
                newestActive && <VendorCouponShareCode locale={locale} coupon={newestActive} />
              )}
            </div>
          )}
          <VendorCouponsPanel
            clock={clock}
            items={items}
            readOnly={readOnly}
            switching={actions.switching}
            onToggle={actions.toggle}
            onToggleFromMenu={actions.toggleFromMenu}
            onDelete={actions.askDelete}
            meta={list.meta}
            counts={counts}
            totalAll={totalAll}
            status={status}
            q={q}
            sort={sort}
            scenario={scenario}
          />
        </>
      ) : (
        <VendorCouponsEmpty locale={locale} readOnly={readOnly} />
      )}

      <div className={cn("grid grid-cols-1 items-start gap-6", preview && "xl:grid-cols-2")}>
        <VendorCouponRules store={list.store} />
        {preview && <VendorCouponCheckoutPreview locale={locale} store={list.store} preview={preview} />}
      </div>

      <VendorCouponDeleteDialog deletion={actions.deletion} />
    </>
  );
}
