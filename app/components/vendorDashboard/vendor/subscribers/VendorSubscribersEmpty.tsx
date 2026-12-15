"use client";

import EmptyPanel from "@/app/components/global/EmptyPanel";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { StoreStatus } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/*
  Nobody is subscribed (build notes 21). The text says where shoppers sign up,
  or how to let them. A store that isn't approved yet also reads when sign-up
  opens, and a suspended one has no button because it can't change its page.
*/
export default function VendorSubscribersEmpty({
  locale,
  hasSection,
  storeStatus,
}: {
  locale: Locale;
  hasSection: boolean;
  storeStatus: StoreStatus;
}) {
  const t = useTranslation("subscribers");
  const suspended = storeStatus === "suspended";
  const notApproved = storeStatus === "pending" || storeStatus === "rejected";
  const invitation = hasSection ? t.empty.withSection : t.empty.withoutSection;

  return (
    <EmptyPanel
      title={t.empty.title}
      body={
        <>
          {suspended ? t.signUp.suspended : invitation}
          {notApproved && (
            <span className="mt-1.5 block font-semibold text-night-ink">{t.empty.waiting}</span>
          )}
        </>
      }
      action={
        hasSection || suspended ? null : (
          <PillLink
            variant="accent"
            href={routes.vendor.landingPage(locale, { add: "newsletter_cta" })}
            className="mt-5"
          >
            {t.signUp.add}
          </PillLink>
        )
      }
    />
  );
}
