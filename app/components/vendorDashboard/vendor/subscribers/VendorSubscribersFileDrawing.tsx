"use client";

import { Link2 } from "lucide-react";
import VendorSubscriberDate from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscriberDate";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Subscriber } from "@/app/lib/dashboard/subscriberTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

/* The first rows of the file, drawn as a spreadsheet. A file reads left to right in both languages (build notes 21). */
export default function VendorSubscribersFileDrawing({
  locale,
  rows,
}: {
  locale: Locale;
  rows: Subscriber[];
}) {
  const t = useTranslation("subscribers.columns");
  const cell = "border-night-ink px-2 py-2.5 text-start not-last:border-e-2";

  return (
    <div dir="ltr" className="overflow-hidden rounded-xl border-2 border-night-ink">
      <table
        aria-labelledby="subscriber-file"
        className="w-full table-fixed border-collapse text-[0.82rem] text-night-ink"
      >
        <thead>
          <tr className="bg-pavement">
            <th scope="col" className={cn(cell, "w-[36%] font-bold")}>{t.email}</th>
            <th scope="col" className={cn(cell, "w-[34%] font-bold")}>{t.signedUp}</th>
            <th scope="col" className={cn(cell, "font-bold")}>{t.link}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ id, email, subscribed_at }) => (
            <tr key={id} className="border-t-2 border-night-ink">
              <td className={cn(cell, "truncate font-semibold")}>{email}</td>
              <td className={cell}>
                <VendorSubscriberDate iso={subscribed_at} locale={locale} />
              </td>
              <td className={cell}>
                <Link2 className="mx-auto size-4.5 text-awning-cobalt" role="img" aria-label={t.link} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
