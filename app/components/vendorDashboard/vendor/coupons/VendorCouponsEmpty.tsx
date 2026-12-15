"use client";

import EmptyPanel from "@/app/components/global/EmptyPanel";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* A store without coupons: no panels above, only this and "How coupons work" (build notes 20). */
export default function VendorCouponsEmpty({ locale, readOnly }: { locale: Locale; readOnly: boolean }) {
  const t = useTranslation("coupons");

  return (
    <EmptyPanel
      title={t.empty.title}
      body={t.empty.body}
      action={
        readOnly ? null : (
          <PillLink variant="accent" href={routes.vendor.newCoupon(locale)} className="mt-5">
            {t.heading.add}
          </PillLink>
        )
      }
    />
  );
}
