"use client";

import VendorSubscriberDate from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscriberDate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Subscriber } from "@/app/lib/dashboard/subscriberTypes";
import type { Locale } from "@/app/lib/global/locales";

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
  const head = "py-2.5 text-start text-sm font-bold text-night-ink";

  return (
    <table aria-labelledby="subscriber-list" className="w-full border-collapse text-start">
      <thead className="max-sm:sr-only">
        <tr className="border-b border-kerb-line">
          <th scope="col" className={`${head} pe-4`}>
            {t.email}
          </th>
          <th scope="col" className={`${head} ps-4`}>
            {t.signedUp}
          </th>
        </tr>
      </thead>
      <tbody className="divide-y divide-kerb-line">
        {items.map(({ id, email, subscribed_at }) => (
          <tr key={id}>
            <th scope="row" className="py-3 pe-4 text-start font-normal">
              <span className="block text-[0.98rem] font-semibold wrap-anywhere text-night-ink">
                {/* Isolated, so the address reads left to right and still starts where its column does. */}
                <bdi dir="ltr">{email}</bdi>
              </span>
              <span className="text-sm text-dusk-ink sm:hidden">
                <VendorSubscriberDate iso={subscribed_at} locale={locale} />
              </span>
            </th>
            <td className="py-3 ps-4 text-sm text-dusk-ink max-sm:hidden">
              <VendorSubscriberDate iso={subscribed_at} locale={locale} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
