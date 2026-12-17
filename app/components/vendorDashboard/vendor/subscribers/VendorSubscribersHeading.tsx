"use client";

import type { ReactNode } from "react";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import VendorSubscriberDate from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscriberDate";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The title of the page with the count, the store and the latest sign-up
  beside it, and "Export CSV" as its action (build notes 21).
*/
export default function VendorSubscribersHeading({
  locale,
  storeName,
  total,
  latestAt,
  action,
}: {
  locale: Locale;
  storeName: string;
  total?: number;
  latestAt: string | null;
  action?: ReactNode;
}) {
  const t = useTranslation("subscribers.heading");

  return (
    <DashboardPageHeading
      title={t.title}
      description={
        total === undefined ? undefined : (
          <>
            {formatPlural(t.people, total, locale)} <bdi>{storeName}</bdi>.
            {latestAt && (
              <>
                {" "}
                {richMessage(t.latest, {
                  date: <VendorSubscriberDate iso={latestAt} locale={locale} />,
                })}
              </>
            )}
          </>
        )
      }
      action={action}
    />
  );
}
