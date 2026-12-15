"use client";

import VendorCouponCheckoutPreview from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponCheckoutPreview";
import VendorCouponDeleteDialog from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponDeleteDialog";
import VendorCouponLastUsed from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponLastUsed";
import VendorCouponNumbers from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponNumbers";
import VendorCouponRules from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponRules";
import VendorCouponShareCode from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponShareCode";
import VendorCouponsEmpty from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsEmpty";
import VendorCouponsPanel from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponsPanel";
import { useVendorCouponActions } from "@/app/hooks/dashboard/useVendorCouponActions";
import { useBrowserTimeZone } from "@/app/hooks/global/useBrowserTimeZone";
import type { VendorCouponList } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

/*
  The coupons page under its title (build notes 20): the two panels, the list
  and the two explanations. One component, because turning a coupon off moves
  the numbers and can take the code to share away.
*/
export default function VendorCouponsBoard({
  locale,
  list,
  storeStatus,
  scenario,
}: {
  locale: Locale;
  list: VendorCouponList;
  storeStatus: StoreStatus;
  scenario: string;
}) {
  const clock = { locale, now: list.now, timeZone: useBrowserTimeZone() };
  const actions = useVendorCouponActions({
    list,
    clock,
    storeWaiting: storeStatus === "pending",
    scenario,
  });
  const { items, counts, total, newestActive } = actions.view;
  const readOnly = storeStatus === "suspended";
  const hasFirstPanel = list.last_use !== null || newestActive !== null;
  const preview = list.preview && !actions.isDeleted(list.preview.coupon.id) ? list.preview : null;

  return (
    <>
      {total > 0 ? (
        <>
          <div className={cn("grid grid-cols-1 items-stretch gap-6", hasFirstPanel && "xl:grid-cols-5")}>
            {list.last_use ? (
              <VendorCouponLastUsed locale={locale} use={list.last_use} />
            ) : (
              newestActive && <VendorCouponShareCode locale={locale} coupon={newestActive} />
            )}
            <VendorCouponNumbers locale={locale} counts={counts} total={total} wide={!hasFirstPanel} />
          </div>
          <VendorCouponsPanel
            clock={clock}
            items={items}
            meta={list.meta}
            total={total}
            scenario={scenario}
            readOnly={readOnly}
            switching={actions.switching}
            onToggle={actions.toggle}
            onDelete={actions.askDelete}
          />
        </>
      ) : (
        <VendorCouponsEmpty locale={locale} readOnly={readOnly} />
      )}

      <div className={cn("grid grid-cols-1 items-stretch gap-6", preview && "xl:grid-cols-2")}>
        <VendorCouponRules store={list.store} />
        {preview && <VendorCouponCheckoutPreview locale={locale} store={list.store} preview={preview} />}
      </div>

      <VendorCouponDeleteDialog deletion={actions.deletion} />
    </>
  );
}
