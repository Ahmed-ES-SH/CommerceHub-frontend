"use client";

import EmptyPanel from "@/app/components/global/EmptyPanel";
import PillLink from "@/app/components/global/PillLink";
import { couponsHref, type CouponSort } from "@/app/helpers/dashboard/vendorCouponsView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* No coupon matches the current filter or search: say so and offer the whole list, keeping the sort. */
export default function VendorCouponsNoResults({
  locale,
  q,
  sort,
  scenario,
}: {
  locale: Locale;
  q: string;
  sort: CouponSort | null;
  scenario: string;
}) {
  const t = useTranslation("coupons.noResults");
  const title = q ? richMessage(t.withTerm, { term: <bdi>{q}</bdi> }) : t.title;

  return (
    <EmptyPanel
      title={title}
      body={t.hint}
      action={
        <PillLink
          variant="line"
          href={couponsHref(locale, { sort }, scenario)}
          className="mt-5 min-h-11"
        >
          {t.clear}
        </PillLink>
      }
    />
  );
}
