"use client";

import Link from "next/link";
import Money from "@/app/components/global/Money";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import VendorCouponTicket from "@/app/components/vendorDashboard/vendor/coupons/VendorCouponTicket";
import { formatVendorDate, formatVendorFullDate } from "@/app/helpers/dashboard/formatVendorDates";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CouponLastUse } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

const SHOWN_ITEMS = 3;

/* The newest order with a coupon (build notes 20): the ticket, the photos, the shopper and what came off. */
export default function VendorCouponLastUsed({ locale, use }: { locale: Locale; use: CouponLastUse }) {
  const t = useTranslation("coupons");

  return (
    <section
      aria-labelledby="coupon-last-used"
      className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl bg-awning-mist p-6 max-sm:p-4 xl:col-span-3"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="coupon-last-used" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
          {t.lastUsed.title}
        </h2>
        <p className="tnum text-[0.92rem] text-night-ink">{formatVendorFullDate(use.placed_at, locale)}</p>
      </div>
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-[220px_1fr]">
        <VendorCouponTicket locale={locale} coupon={use.coupon} />
        <div className="flex min-w-0 flex-col gap-4">
          <div className="flex flex-wrap gap-3">
            {use.items.slice(0, SHOWN_ITEMS).map((item) => (
              <VendorOrderThumb
                key={item.id}
                image={item.image}
                icon={item.icon}
                name={item.product_name}
                size="xl"
              />
            ))}
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="flex min-w-0 flex-col">
              <p className="text-[1.05rem] font-bold text-night-ink">
                {richMessage(t.lastUsed.who, {
                  name: <bdi>{use.customer_name}</bdi>,
                  date: <span className="tnum">{formatVendorDate(use.placed_at, locale)}</span>,
                })}
              </p>
              <Link
                href={routes.vendor.order(locale, use.order_number)}
                className="tnum inline-flex min-h-11 items-center text-[0.95rem] font-bold text-awning-cobalt hover:underline"
              >
                <span>{richMessage(t.lastUsed.order, { number: <bdi dir="ltr">{use.order_number}</bdi> })}</span>
              </Link>
            </div>
            <p className="tnum font-heading text-[2.1rem] leading-none font-extrabold text-night-ink max-sm:text-[1.7rem]">
              {richMessage(t.discount, { value: <Money cents={use.discount_cents} locale={locale} /> })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
