"use client";

import { useSyncExternalStore } from "react";
import type { Locale } from "@/app/lib/global/locales";

type Kind = "time" | "day" | "weekday" | "date" | "dateTime";
type Props = { iso: string; locale: Locale; kind: Kind; className?: string };

function subscribe(): () => void {
  return () => {};
}

export default function LocalTime({ iso, locale, kind, className }: Props) {
  const label = useSyncExternalStore(
    subscribe,
    () => format(iso, locale, kind),
    () => format(iso, locale, kind, "UTC"),
  );
  return <time dateTime={iso} dir="auto" className={`tnum ${className ?? ""}`}>{label}</time>;
}

/*
  The parts are named one by one: with dateStyle "medium", Arabic prints the
  month as a number (12/12/2026).
*/
const dateParts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" };
const timeParts: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit" };

const kindParts: Record<Kind, Intl.DateTimeFormatOptions> = {
  time: timeParts,
  day: { day: "numeric", month: "short" },
  weekday: { weekday: "long", day: "numeric", month: "short" },
  date: dateParts,
  dateTime: { ...dateParts, ...timeParts },
};

function format(iso: string, locale: Locale, kind: Kind, timeZone?: string): string {
  return new Intl.DateTimeFormat(locale, {
    ...kindParts[kind],
    numberingSystem: "latn",
    timeZone,
  }).format(new Date(iso));
}
