"use client";

import { Mail } from "lucide-react";
import VendorSubscriberDate from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscriberDate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Subscriber } from "@/app/lib/dashboard/subscriberTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/*
  The emails are plain text, not links, and a long one wraps inside its row
  (build notes 21). On a phone the date moves under the email.
*/
export default function VendorSubscribersTable({
  locale,
  items,
}: {
  locale: Locale;
  items: Subscriber[];
}) {
  const t = useTranslation("subscribers.columns");
  const head = "px-4 py-3 text-start text-[0.88rem] font-bold text-night-ink";

  return (
    <table aria-labelledby="subscriber-list" className="w-full border-collapse text-start">
      <thead>
        <tr className="bg-pavement">
          <th scope="col" className={cn(head, "rounded-s-xl max-sm:rounded-e-xl")}>
            {t.email}
          </th>
          <th scope="col" className={cn(head, "rounded-e-xl max-sm:hidden")}>
            {t.signedUp}
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-kerb-line">
        {items.map(({ id, email, subscribed_at }) => (
          <tr key={id}>
            <th scope="row" className="px-4 py-3 text-start font-normal max-sm:px-1">
              <span className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-awning-mist text-night-ink"
                >
                  <Mail className="size-4.5" />
                </span>
                <span className="flex min-w-0 flex-col items-start">
                  <span dir="ltr" className="text-[0.98rem] font-semibold [overflow-wrap:anywhere] text-night-ink">
                    {email}
                  </span>
                  <span className="text-[0.88rem] text-dusk-ink sm:hidden">
                    <VendorSubscriberDate iso={subscribed_at} locale={locale} />
                  </span>
                </span>
              </span>
            </th>
            <td className="px-4 py-3 text-[0.94rem] text-dusk-ink max-sm:hidden">
              <VendorSubscriberDate iso={subscribed_at} locale={locale} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
