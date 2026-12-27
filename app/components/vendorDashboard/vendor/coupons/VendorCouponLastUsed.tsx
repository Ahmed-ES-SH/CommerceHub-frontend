"use client";

import Link from "next/link";
import Money from "@/app/components/global/Money";
import VendorCouponLastUsedItem from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponLastUsedItem";
import VendorCouponTicket from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponTicket";
import { formatVendorDate } from "@/app/helpers/dashboard/formatVendorDates";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponLastUse } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

const SHOWN_ITEMS = 2;

/* The newest order with a coupon (build notes 20): a compact strip with the ticket, photos and what came off. */
export default function VendorCouponLastUsed({ locale, use }: { locale: Locale; use: CouponLastUse }) {
  const t = useTranslation("coupons");
  const shown = use.items.slice(0, SHOWN_ITEMS);

  return (
    <section
      aria-labelledby="coupon-last-used"
      // The amount moves below when the code and the order number would get too little room.
      className="flex min-w-0 flex-wrap items-center gap-3 rounded-[14px] border border-kerb-line bg-canvas-white p-3 sm:gap-4 sm:p-4"
    >
      <div className="hidden shrink-0 sm:block">
        <VendorCouponTicket locale={locale} coupon={use.coupon} compact />
      </div>
      {shown.length > 0 && (
        <ul className="m-0 flex list-none items-center gap-2 p-0" aria-label={t.lastUsed.items}>
          {shown.map((item, index) => (
            <VendorCouponLastUsedItem
              key={item.id}
              item={item}
              className={index === 0 ? undefined : "hidden sm:block"}
            />
          ))}
        </ul>
      )}
      <div className="flex min-w-40 flex-1 flex-col gap-0.5">
        <h2 id="coupon-last-used" className="font-heading text-[1.05rem] leading-tight font-extrabold text-night-ink">
          {t.lastUsed.title}
        </h2>
        <p className="text-[0.95rem] font-bold wrap-anywhere text-night-ink sm:hidden">
          <bdi dir="ltr">{use.coupon.code}</bdi>
        </p>
        <p className="hidden truncate text-[0.92rem] text-dusk-ink sm:block">
          {richMessage(t.lastUsed.who, {
            name: <bdi>{use.customer_name}</bdi>,
            date: <span className="tnum">{formatVendorDate(use.placed_at, locale)}</span>,
          })}
        </p>
        <Link
          href={routes.vendor.order(locale, use.order_number)}
          className="tnum inline-flex min-h-11 items-center text-[0.92rem] font-bold text-awning-cobalt hover:underline"
        >
          <span>{richMessage(t.lastUsed.order, {
              number: (
                <bdi dir="ltr" className="whitespace-nowrap">
                  {use.order_number}
                </bdi>
              ),
            })}</span>
        </Link>
      </div>
      <p className="tnum ms-auto shrink-0 font-heading text-[1.45rem] leading-none font-extrabold text-night-ink sm:text-[1.8rem]">
        {richMessage(t.discount, { value: <Money cents={use.discount_cents} locale={locale} /> })}
      </p>
    </section>
  );
}
