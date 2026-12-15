"use client";

import PillLink from "@/app/components/global/PillLink";
import { couponFormHeadingId } from "@/app/helpers/dashboard/couponFormFocus";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  Stands in place of the form when there is nothing to fill in: the coupon was
  deleted in another window, or the store is suspended. The title can take the
  focus, because the fields that had it are gone.
*/
export default function CouponFormNotice({
  locale,
  title,
  body,
}: {
  locale: Locale;
  title: string;
  body: string;
}) {
  const t = useTranslation("couponForm");

  return (
    <section className="flex flex-col items-start gap-4 rounded-2xl border border-kerb-line bg-canvas-white p-8 max-sm:p-5">
      <h1 id={couponFormHeadingId} tabIndex={-1} className="text-headline text-night-ink">
        {title}
      </h1>
      <p className="text-[1rem] text-dusk-ink">{body}</p>
      <PillLink href={routes.vendor.coupons(locale)} variant="accent">
        {t.back}
      </PillLink>
    </section>
  );
}
