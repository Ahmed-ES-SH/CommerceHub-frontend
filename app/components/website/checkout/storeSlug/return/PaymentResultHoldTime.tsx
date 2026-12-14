"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  /** The moment the items are held until, in UTC. */
  iso: string;
  locale: Locale;
};

/** The clock of the browser never changes while the page stands. */
function subscribe(): () => void {
  return () => {};
}

/*
  The hold time in the shopper's own time zone. The server cannot know it, so
  the page starts in UTC and the browser's clock takes over.
*/
export default function PaymentResultHoldTime({ iso, locale }: Props) {
  const label = useSyncExternalStore(
    subscribe,
    () => formatTime(iso, locale),
    () => formatTimeInZone(iso, locale, "UTC"),
  );

  return (
    <time dateTime={iso} dir="ltr" className="tnum">
      {label}
    </time>
  );
}

function formatTime(iso: string, locale: Locale): string {
  return formatTimeInZone(iso, locale);
}

function formatTimeInZone(iso: string, locale: Locale, timeZone?: string): string {
  return new Intl.DateTimeFormat(locale, {
    hour: "numeric",
    minute: "2-digit",
    numberingSystem: "latn",
    ...(timeZone ? { timeZone } : {}),
  }).format(new Date(iso));
}
