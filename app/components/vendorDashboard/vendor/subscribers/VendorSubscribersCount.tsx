"use client";

import { Mail } from "lucide-react";
import VendorSubscriberDate from "@/app/components/vendorDashboard/vendor/subscribers/VendorSubscriberDate";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  "37 subscribers" in the dark panel (build notes 21), with the number larger
  than the word. Arabic says one and two without a digit, so the phrase may
  hold no number to enlarge.
*/
export default function VendorSubscribersCount({
  locale,
  total,
  latestAt,
}: {
  locale: Locale;
  total: number;
  latestAt: string;
}) {
  const t = useTranslation("subscribers");
  const number = formatNumber(total, locale);
  const phrase = formatPlural(t.count, total, locale);

  return (
    <section
      aria-labelledby="subscriber-count"
      className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-4"
    >
      <Mail className="size-10" aria-hidden="true" focusable="false" />
      <h2 id="subscriber-count" className="tnum font-heading text-[1.45rem] font-extrabold">
        {richMessage(phrase.replace(number, "{number}"), {
          number: <span className="text-[4.5rem] leading-none">{number}</span>,
        })}
      </h2>
      <p className="text-[0.95rem] text-ink-haze">
        {richMessage(t.latest, { date: <VendorSubscriberDate iso={latestAt} locale={locale} /> })}
      </p>
    </section>
  );
}
